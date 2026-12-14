import love from 'eslint-config-love';

export default [
    {
        ignores: ['node_modules/', 'dist/']
    },
    {
        ...love,
        files: ['**/*.js', '**/*.ts']
    }
];