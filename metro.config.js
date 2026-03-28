const path = require('path');
const fs = require('fs');
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const { wrapWithReanimatedMetroConfig } = require('react-native-reanimated/metro-config');
const metroResolver = require('metro-resolver').default;

/** @type {import('expo/metro-config').MetroConfig} */
let config = getDefaultConfig(__dirname);

config = withNativeWind(config, { input: './global.css' });
config = wrapWithReanimatedMetroConfig(config);

const prevResolveRequest = config.resolver.resolveRequest;

// Obejście: withCssInterop (NativeWind) potrafi zepsuć rozwiązywanie relatywnych importów
// typu `./StaticNavigation.js` w `@react-navigation/core` — plik jest na dysku, ale Metro
// zgłasza "Unable to resolve". Najpierw próbujemy jawnej ścieżki do sąsiada katalogu.
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    typeof moduleName === 'string' &&
    moduleName.startsWith('.') &&
    context.originModulePath
  ) {
    const absolute = path.resolve(
      path.dirname(context.originModulePath),
      moduleName,
    );
    try {
      if (fs.existsSync(absolute)) {
        const stat = fs.statSync(absolute);
        if (stat.isFile()) {
          return { type: 'sourceFile', filePath: absolute };
        }
      }
    } catch {
      // fall through
    }
  }
  if (prevResolveRequest) {
    return prevResolveRequest(context, moduleName, platform);
  }
  return metroResolver.resolve(context, moduleName, platform);
};

module.exports = config;
