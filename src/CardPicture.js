import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { symbols } from './symbols';

// Always shown beside its words, so screen readers skip it.
export function CardPicture({ card, size }) {
  const { fill, cut, line } = symbols[card.id];
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" testID="picture">
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Path d={fill} fill={card.ink} />
        {cut ? <Path d={cut} fill={card.color} /> : null}
        {line ? <Path d={line} fill="none" stroke={card.ink} strokeWidth={4} strokeLinecap="round" /> : null}
      </Svg>
    </View>
  );
}
