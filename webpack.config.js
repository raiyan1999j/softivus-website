const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const fs = require('fs');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const HtmlWebpackSimpleIncludePlugin = require('html-webpack-simple-include-plugin');
const autoprefixer = require('autoprefixer');

// Define the root directory containing the HTML files
const rootDirectory = path.resolve(__dirname, 'src');

// Function to generate HtmlWebpackPlugin instances for each HTML file
function generateHtmlPlugins(rootDir) {
  const plugins = [];
  // Read the root directory
  const files = fs.readdirSync(rootDir);

  // Filter HTML Pages files
  const htmlPageFiles = files.filter((file) => path.extname(file) === '.html');
  // Loop through HTML files
  htmlPageFiles.forEach((file) => {
    plugins.push(
      new HtmlWebpackPlugin({
        filename: file,
        template: path.join(rootDir, file), // Fix: Change `directory` to `rootDir`
        inject: 'body',
      })
    );
  });

  return plugins;
}

const htmlFiles = generateHtmlPlugins(rootDirectory);
// dynamic partial files
const partialsDir = path.resolve(__dirname, 'src/partials');
const includeMappings = [];
fs.readdirSync(partialsDir)
  .filter((file) => path.extname(file) === '.html')
  .forEach((file) => {
    const partial = path.basename(file, '.html');
    const content = fs.readFileSync(path.join(partialsDir, file), 'utf-8');
    includeMappings.push({ tag: `<include-${partial} />`, content });
    includeMappings.push({ tag: `<include-${partial}></include-${partial}>`, content });
  });

module.exports = {
  entry: {
    main: './src/assets/script/index.js',
  },
  mode: process.env.NODE_ENV || 'development',
  devServer: {
    watchFiles: ['./src/**/*'],
    hot: true,
    port: 5001,
    client: {
      overlay: {
        runtimeErrors: false,
      },
    },
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        include: path.resolve(__dirname, 'src'),
        use: [MiniCssExtractPlugin.loader, 'css-loader', 'postcss-loader'],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
      },
      {
        test: /\.(scss)$/,
        use: [
          {
            // Adds CSS to the DOM by injecting a `<style>` tag
            loader: MiniCssExtractPlugin.loader,
          },
          {
            // Interprets `@import` and `url()` like `import/require()` and will resolve them
            loader: 'css-loader',
            options: {
              url: false,
            },
          },
          {
            // Loader for webpack to process CSS with PostCSS
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: [autoprefixer],
              },
            },
          },
          {
            // Loads a SASS/SCSS file and compiles it to CSS
            loader: 'sass-loader',
          },
        ],
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i, // Match font files
        type: 'asset/resource', // Webpack 5 way to handle assets
        generator: {
          filename: 'assets/fonts/[name][ext]', // Output to 'assets/fonts'
        },
      },
    ],
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: 'assets/css/index.css',
    }),
    new CopyPlugin({
      patterns: [{ from: 'src/assets', to: 'assets' }],
    }),
    ...htmlFiles,
    new HtmlWebpackSimpleIncludePlugin(includeMappings),
  ],
  output: {
    filename: 'assets/script/app.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
};
