import _eslintPluginIsotropic from 'eslint-plugin-isotropic';
import _globals from 'globals';

const {
    configs: {
        isotropic: _isotropicConfig,
        packageJson: _packageJsonConfig
    }
} = _eslintPluginIsotropic;

export default [
    {
        ..._isotropicConfig,
        languageOptions: {
            ..._isotropicConfig.languageOptions,
            globals: {
                ...Object.keys(_globals.node).reduce((globalConfigByName, name) => {
                    globalConfigByName[name] = 'off';
                    return globalConfigByName;
                }, {}),
                ..._globals.browser
            }
        },
        rules: {
            ..._isotropicConfig.rules,
            'isotropic/node/no-unsupported-features/node-builtins': 'off',
            'isotropic/node/prefer-global/buffer': 'off',
            'isotropic/node/prefer-global/console': 'off',
            'isotropic/node/prefer-global/process': 'off',
            'isotropic/node/prefer-global/text-decoder': [
                'error',
                'always'
            ],
            'isotropic/node/prefer-global/text-encoder': [
                'error',
                'always'
            ],
            'isotropic/node/prefer-global/timers': 'off',
            'no-restricted-imports': [
                'error',
                {
                    patterns: [{
                        message: 'Browsers don\'t have the modules of Node.js.',
                        regex: '^node:'
                    }]
                }
            ]
        }
    },
    {
        files: [
            'test/**'
        ],
        rules: {
            'no-restricted-imports': 'off'
        }
    },
    _packageJsonConfig
];
