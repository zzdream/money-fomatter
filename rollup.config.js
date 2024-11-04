import { terser } from 'rollup-plugin-terser';

export default {
    input: 'index.js', // 你的入口文件
    output: {
        file: 'dist/index.min.js', // 输出的文件名
        format: 'umd', // 输出格式
        name: 'MoneyFormatter', // 库名称
    },
    plugins: [terser()], // 压缩插件
};
