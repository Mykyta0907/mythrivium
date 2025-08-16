module.exports = {
    testEnvironment: "jest-environment-jsdom",
    setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
    moduleFileExtensions: ["js", "jsx", "ts", "tsx"],
    testMatch: ["**/?(*.)+(test|spec).[jt]s?(x)"],
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/$1",
        "\\.(css|scss|sass)$": "identity-obj-proxy"
    },
};
