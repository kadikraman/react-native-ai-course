// Lets the site import a Markdown file as a string, such as a skill to show in a prompt.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.resolver.sourceExts.push('md');
config.transformer.babelTransformerPath = require.resolve('./metro-text-transformer.js');

module.exports = config;
