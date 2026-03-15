module.exports = {
    require: ['src/Steps/**/*.ts', './src/support/hooks.ts', './src/support/world.ts'],
    requireModule: ['ts-node/register'],
    format: ['json:./outputs/reports/json/cucumber-report.json'],
    parallel: 1,
    exit: true,
    paths: ['./Features/']
};
