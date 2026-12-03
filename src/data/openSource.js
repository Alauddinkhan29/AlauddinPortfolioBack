// Upstream contributions, owner-confirmed 2026-12-03. Ingested as its own
// knowledge-base source ('open-source') because the resume does not mention it.
//
// Each record is one self-contained chunk, so chunkText never splits a pull
// request in half. The wording limits are deliberate: upstream rated the issue
// Low, and two merged pull requests is a contribution, not maintainership.
module.exports = [
    {
        ref: 'overview',
        content: `Open source: react-native-reanimated (software-mansion).
Alauddin has two merged pull requests in react-native-worklets, which is part of
the react-native-reanimated repository. Both fixes ship in react-native-worklets
v0.15.0. Describe this as two merged contributions to that library. He is not a
maintainer or a core contributor of it, and these fixes are to
react-native-reanimated, not to React Native itself. Upstream assessed the
severity as Low: never call the fixes critical, and never claim they affect
large numbers of users, apps or downloads.
He wrote about the work in "I rewrote my app's animation layer because I misread
one error message" on dev.to:
https://dev.to/alauddin_khan_004f23bf9c4/i-rewrote-my-apps-animation-layer-because-i-misread-one-error-message-55lg`,
    },
    {
        ref: 'pull/11705',
        content: `Open source pull request #11705 in react-native-reanimated, merged and
shipping in react-native-worklets v0.15.0. The bug: a missing Babel plugin
crashed apps at startup with "Cannot read property 'bytecode' of undefined". The
library's own "transform not applied" check already existed, but it ran one step
after the crash it was meant to catch. Alauddin moved that check earlier so the
clear error appears instead of the crash.
Pull request: https://github.com/software-mansion/react-native-reanimated/pull/11705
Related issue #11674: https://github.com/software-mansion/react-native-reanimated/issues/11674
Minimal reproduction he published: https://github.com/Alauddinkhan29/reanimated-11674-repro`,
    },
    {
        ref: 'pull/11711',
        content: `Open source pull request #11711 in react-native-reanimated, merged and
shipping in react-native-worklets v0.15.0. The bug: the Babel plugin opened a
console window per worklet on Windows when compiling to Hermes bytecode.
Alauddin added the missing windowsHide option, with test coverage.
Pull request: https://github.com/software-mansion/react-native-reanimated/pull/11711`,
    },
];
