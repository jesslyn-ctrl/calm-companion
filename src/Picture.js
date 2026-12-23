import { View } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';
import { layers } from './calc/book';
import { pictures, symbols, tabShapes } from './symbols';

// Pictures are always beside their words, or inside a button with a label, so screen readers skip them.
function Hidden({ children, ...props }) {
  return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" {...props}>{children}</View>;
}

// One flat symbol: { color, ink, fill, cut, line }.
export function Picture({ picture, size }) {
  const { color, ink, fill, cut, line } = picture;
  return (
    <Hidden testID="picture">
      <Svg width={size} height={size} viewBox="0 0 48 48">
        {fill ? <Path d={fill} fill={ink} /> : null}
        {cut ? <Path d={cut} fill={color} /> : null}
        {line ? <Path d={line} fill="none" stroke={ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /> : null}
      </Svg>
    </Hidden>
  );
}

export const CardPicture = ({ card, size }) => <Picture picture={{ ...card, ...symbols[card.id] }} size={size} />;

export function TabPicture({ tab, open, color, page }) {
  const { shape, detail } = tabShapes[tab];
  const line = { strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' };
  return (
    <Hidden>
      <Svg width={26} height={26} viewBox="0 0 24 24">
        <Path d={shape} fill={open ? color : 'none'} stroke={color} {...line} />
        {detail ? <Path d={detail} fill="none" stroke={open && tab !== 'cards' ? page : color} {...line} /> : null}
      </Svg>
    </Hidden>
  );
}

// A book picture, standing on its floor at the bottom of the space it is given.
export function Scene({ picture, width }) {
  const { ink } = pictures[picture];
  return (
    <Hidden style={{ width: '100%', height: width * 1.1, alignItems: 'center' }}>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: width * 0.275, backgroundColor: ink, opacity: 0.14 }} />
      <Svg width={width} height={width * 1.1} viewBox="0 0 300 330">
        {layers(picture).map((layer, i) => (
          <G key={i} transform={`translate(${layer.x} ${layer.y}) scale(${layer.scale})`}>
            <Path d={layer.d} fill={layer.fill ?? 'none'} stroke={layer.stroke} strokeWidth={layer.width} strokeLinecap="round" />
          </G>
        ))}
      </Svg>
    </Hidden>
  );
}
