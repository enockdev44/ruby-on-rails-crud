// webpack.config.js
"use strict";

const path = require('path');

module.exports = {
  // The base directory for resolving entry points and loaders
  context: __dirname,

  // Entry points for your JavaScript bundles (packs)
  entry: {
    application: './app/javascript/packs/application.js',
    consumer: './app/javascript/channels/consumer.js',
    my_component: './app/javascript/src/my_component.js'
    // Add more entry points as needed, e.g., 'admin': './app/javascript/packs/admin.js'
  },

  // Output configuration for the compiled assets
  output: {
    path: path.resolve(__dirname, 'public/packs'), // Where compiled assets are placed
    filename: '[name]-[hash].js', // Filename with a hash for cache busting
    publicPath: '/packs/', // Public path for assets in the browser
  },

  // Module rules for handling different file types (loaders)
  module: {
    rules: [
      // Add more rules for other asset types like images, fonts, etc.
    ],
  },

  // Plugins for various functionalities (e.g., HTML generation, optimization)
  plugins: [
    // Example: Clean webpack output directory before building
    // new CleanWebpackPlugin(),
  ],

  // Development server configuration (for hot module reloading, etc.)
  devServer: {
    // ... (configuration for webpack-dev-server if used)
  },

  // Other configurations like resolve, optimization, etc.
};