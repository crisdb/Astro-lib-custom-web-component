const path = require("path");
const CleanWebpackPlugin = require("clean-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = {
  entry: {
    app: "./src/astro-app.js"
  },
  module: {
    rules: [
      {
        test: /\.(html)$/,
        use: ["text-loader"]
      },
      {
        test: /\.(css)$/,
        use: ["text-loader"]
      }
    ]
  },
  plugins: [
    new CleanWebpackPlugin(["dist"]),
    new CopyWebpackPlugin(
      [
        {
          from: "public/*/**.*",
          to: ".",
          toType: "dir"
        },
        {
          from: "index.html",
          to: ".",
          toType: "dir"
        },
        {
          from: "favicon.ico",
          to: "facicon.ico"
        },
        {
          from: path.resolve(
            __dirname,
            "node_modules/@webcomponents/webcomponentsjs/*.js"
          ),
          to: "node_modules/@webcomponents/webcomponentsjs/[name].[ext]"
        }
      ],
      {}
    )
  ],
  output: {
    filename: "[name].bundle.js",
    path: path.resolve(__dirname, "dist")
  }
};
