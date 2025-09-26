/**
 * rn推荐：https:// github.com/yannickcr/eslint-plugin-react#recommended
 * ESLint配置详解：https://blog.csdn.net/mafan121/article/details/77965252
 */
module.exports = {
    root: true,
    env: { es6: true },
    extends: [
        '@react-native-community',
        'eslint:recommended',
        'plugin:flowtype/recommended',
        'plugin:prettier/recommended',
        'plugin:import/errors',
    ],
    parser: '@babel/eslint-parser',
    parserOptions: {
        parser: 'babel-eslint',
        ecmaVersion: 2018,
        sourceType: 'module',
    },
    settings: {
        react: { version: 'detect' },
        'import/ignore': ['node_modules'],
    },
    globals: { module: true },
    plugins: ['import', 'react', 'react-native', 'flowtype', 'react-hooks'],
    // The values 0, 1, and 2 in rules represent not enabling checks, warnings, and errors, respectively
    rules: {
        'react-native/no-inline-styles': 'off',
        'prettier/prettier': 0,

        'import/no-duplicates': 'error', // The same file can only be imported once per module
        'import/no-namespace': 'error', // Prohibit the use of wildcards for import *
        'import/no-mutable-exports': 'off', // Prohibit the use of var
        'import/first': 'error', // Ensure that all imports appear before other statements
        'eqeqeq': ['off'],

        'for-direction': 'error', // Force the counter of the update clause in the 'for' loop to move in the correct direction
        'getter-return': 'error', // Force a return statement to appear in the getter attribute
        'no-async-promise-executor': 'error', // This rule aims to prohibit the use of asynchronous Promise executor functions
        'no-compare-neg-zero': 'error', // Prohibit comparison with -0
        'no-cond-assign': 'error', // Prohibit assignment operators in conditional statements
        'no-constant-condition': 'warn', // Prohibit the use of constant expressions in conditions
        'no-control-regex': 'error', // Prohibit the use of Control character in regular expressions
        'no-dupe-args': 'error', // Prohibit duplicate parameters from appearing in function definitions
        'no-dupe-keys': 'error', // Prohibit duplicate keys in object literals
        'no-duplicate-case': 'error', // Prohibit duplicate case labels
        'no-empty': 'warn', // Suppress empty statement blocks
        'no-empty-character-class': 'error', // Prohibit Null character set in regular expression
        'no-ex-assign': 'error', // Prohibit reassigning parameters to catch clauses
        'no-extra-boolean-cast': 'error', // Suppress unnecessary boolean Type conversion
        'no-func-assign': 'error', // Prohibit reassignment of function declarations
        'no-inner-declarations': 'warn', // Prohibit variable or function declarations in nested blocks
        'no-invalid-regexp': 'warn',
        'no-irregular-whitespace': 'error',
        'no-misleading-character-class': 'off',
        'no-obj-calls': 'error',
        'no-prototype-builtins': 'error',
        'no-regex-spaces': 'error',
        'no-sparse-arrays': 'error',
        'no-template-curly-in-string': 'warn',
        'no-unexpected-multiline': 'error',
        'no-unreachable': 'off',
        'no-unsafe-finally': 'error',
        'no-unsafe-negation': 'error',
        'use-isnan': 'error',
        'valid-typeof': 'error',
        'no-alert': 'off',
        'no-case-declarations': 'off',
        'no-empty-pattern': 'error',
        'no-fallthrough': 'warn',
        'no-global-assign': 'error',
        'no-implicit-globals': 'warn',
        'no-implied-eval': 'warn',
        'no-lone-blocks': 'warn',
        'no-multi-spaces': 'warn',
        'no-new-wrappers': 'error',
        'no-new-func': 'error',
        'no-octal': 'error',
        'no-redeclare': 'off',
        'no-self-assign': 'error',
        'no-self-compare': 'warn',
        'prefer-rest-params': 'error',
        'no-useless-catch': 'warn',
        'no-useless-escape': 0,
        'no-with': 'error',
        radix: 'warn',
        'wrap-iife': 'error',
        yoda: 'error',
        'no-delete-var': 'error',
        'no-shadow-restricted-names': 'off',
        'no-undef': 'off',
        'no-eval': 2,
        'no-var': 'off',
        'arrow-body-style': 2,
        'no-new-object': 'error',
        'prefer-object-spread': 'error',
        'object-shorthand': ['error'],
        'no-floating-decimal': ['off', 'always'],
        'no-loop-func': 2,
        'constructor-super': 'error',
        'no-class-assign': 'error',
        'no-const-assign': 'error',
        'no-dupe-class-members': 'error',
        'no-duplicate-imports': 'error',
        'no-new-symbol': 'error',
        'no-this-before-super': 'error',
        'no-useless-computed-key': 'warn',
        'no-useless-rename': 'error',
        'require-yield': 'error',
        'no-extend-native': 'warn',

        'array-bracket-spacing': [
            'error',
            'never',
            {
                singleValue: false,
                arraysInArrays: false,
            },
        ],
        'block-spacing': 2,
        'brace-style': 2,
        'comma-spacing': [
            'error',
            {
                before: false,
                after: true,
            },
        ],
        'comma-style': ['error', 'last'],
        'computed-property-spacing': 2,
        'eol-last': ['error', 'always'],
        'func-call-spacing': 2,
        'function-paren-newline': ['error', 'multiline-arguments'],
        'implicit-arrow-linebreak': ['error', 'beside'],
        indent: [
            'error',
            4,
            {
                ImportDeclaration: 'first',
                SwitchCase: 1,
            },
        ],
        'keyword-spacing': [
            'error', {
                before: true,
                after: true,
            },
        ],
        'key-spacing': [
            'error', {
                beforeColon: false,
                afterColon: true,
            },
        ],
        'new-cap': 'off',
        'new-parens': 'error',
        'newline-per-chained-call': [
            'error', { ignoreChainWithDepth: 4 },
        ],
        'no-array-constructor': 'warn',
        'no-mixed-spaces-and-tabs': 'error',
        'no-multi-assign': 'error',
        'no-multiple-empty-lines': [
            'error', { max: 2 },
        ],
        'no-tabs': 'error',
        'no-trailing-spaces': 'error',
        'no-whitespace-before-property': 'error',
        quotes: [
            'error', 'single', { allowTemplateLiterals: true },
        ],
        'quote-props': ['error', 'as-needed'],
        'space-before-blocks': ['error', 'always'],
        'space-before-function-paren': [
            'error', {
                named: 'never',
                anonymous: 'always',
                asyncArrow: 'always',
            },
        ],
        'object-curly-spacing': ['error', 'always'],
        'object-property-newline': [
            'error',
            { allowAllPropertiesOnSameLine: false },
        ],
        'arrow-spacing': 'error',
        'space-infix-ops': 'error',
        'spaced-comment': 'error',
        'arrow-parens': ['error', 'as-needed'],
        'linebreak-style': ['error', 'unix'],

        'no-useless-constructor': 0,
        'react/jsx-filename-extension': 'off',
        'react/no-string-refs': 1, // Using this.refs is deprecated
        'react/display-name': 'off',
        'react/prop-types': 'off',
        'react/no-unstable-nested-components': 'off',
        'handle-callback-err': 'off',
        'no-unused-vars': 'off',
        "@typescript-eslint/no-unused-vars": ["off"],
        'sort-imports': 'off',
        'sort-keys': 'off',
        'react/jsx-key': 1,
        'import/default': 'off',
        'import/order': [1, { groups: ['builtin', 'external', 'parent', 'sibling', 'index'] }],
        'import/no-unresolved': 'off',
        'import/namespace': 'off',
        'rest-spread-spacing': 1,
        'array-bracket-newline': [1, 'consistent'],

        'no-underscore-dangle': 0,
        'no-spaced-func': 1,
        'no-use-before-define': [1, {
            variables: false,
            functions: true,
            classes: true,
        }],
        'jsx-quotes': [1, 'prefer-double'],
        'react/button-has-type': [1, {
            button: true,
            submit: true,
            reset: true,
        }],
        'react/default-props-match-prop-types': [1, { allowRequiredDefaults: true }], // Prevent extraneous defaultProps on components
        'react/destructuring-assignment': [0, 'always'], //  Rule enforces consistent usage of destructuring assignment in component
        'react/forbid-component-props': [0, { forbid: ['className'] }], // Forbid certain props on Components
        'react/forbid-foreign-prop-types': 1,
        'react/no-find-dom-node': 1, // Prevent usage of findDOMNode
        'react/no-is-mounted': 1, // Prevent usage of isMounted
        'react/no-redundant-should-component-update': 1, // Prevent usage of shouldComponentUpdate when extending React.PureComponent
        'react/no-this-in-sfc': 1, //  Prevent using this in stateless functional components
        'react/no-unescaped-entities': 0, // Prevent invalid characters from appearing in markup
        'react/no-will-update-set-state': 1, // Prevent usage of setState in componentWillUpdate
        'react/require-default-props': 'off', // Enforce a defaultProps definition for every prop that is not a required "react/require-optimization": 1, // Enforce React components to have a shouldComponentUpdate method
        'react/require-render-return': 1, // Enforce ES5 or ES6 class for returning value in render function
        'react/forbid-prop-types': 'off', // propTypes

        'react/jsx-wrap-multilines': [
            1,
            {
                declaration: 'parens',
                assignment: 'parens',
                return: 'parens',
                arrow: 'parens',
                condition: 'ignore',
                logical: 'ignore',
                prop: 'ignore',
            },
        ], // Prevent missing parentheses around multilines JSX (fixable
        'react/jsx-props-no-multi-spaces': 1, // Disallow multiple spaces between inline JSX props (fixable)
        'react/jsx-one-expression-per-line': 0, // Limit to one expression per line in JSX
        'react/jsx-handler-names': 0, // Enforce event handler naming conventions in JSX
        'react/jsx-closing-tag-location': 1, // Validate closing tag location in JSX (fixable)
        'react/jsx-boolean-value': 1,
        'react/jsx-closing-bracket-location': [1, {
            nonEmpty: false,
            selfClosing: 'tag-aligned',
        }],
        'react/jsx-curly-spacing': [1, {
            when: 'never',
            children: true,
        }],
        'react/jsx-indent-props': [0, 4],
        'react/jsx-max-props-per-line': [1, { maximum: 5 }],
        'react/jsx-no-bind': 0,
        'react/jsx-no-duplicate-props': 1,
        'react/jsx-no-literals': 0,
        'react/jsx-no-undef': 1,
        'react/jsx-pascal-case': 0,
        'react/jsx-sort-props': 0,
        'react/jsx-uses-react': 1,
        'react/jsx-uses-vars': 1,
        'react/no-danger': 0,
        'react/no-did-mount-set-state': 0,
        'react/no-did-update-set-state': 1,
        'react/no-multi-comp': 0,
        'react/no-set-state': 0,
        'react/no-unknown-property': 1,
        'react/prefer-es6-class': 1,
        'react/react-in-jsx-scope': 1,
        'react/self-closing-comp': 0,
        'react/no-array-index-key': 0,
        'react/no-deprecated': 0,
        'react/jsx-equals-spacing': 1,
        'prefer-arrow-callback': 0,
        'react/jsx-no-comment-textnodes': 1,
        'lines-between-class-members': [1, 'always', { exceptAfterSingleLine: true }],
        'no-return-assign': 0,
    },
}

