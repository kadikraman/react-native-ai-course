const upstream = require('@expo/metro-config/babel-transformer');

module.exports = {
  ...upstream,
  transform(props) {
    if (props.filename.endsWith('.md')) {
      return upstream.transform({ ...props, src: `module.exports = ${JSON.stringify(props.src)};` });
    }
    return upstream.transform(props);
  },
};
