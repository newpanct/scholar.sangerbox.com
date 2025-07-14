const { CracoAntDesignPlugin } = require('craco-antd');

module.exports = {
  plugins: [
    {
      plugin: CracoAntDesignPlugin,
      options: {
        customizeTheme: {
          '@primary-color': 'rgb(66,133,244)',
          '@link-color': '#1890ff', 
          '@success-color': '#52c41a', 
        },
      },
    },
  ],
};
    