import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  useWindowDimensions,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Svg, {
  ClipPath,
  Image as SvgImage,
  Defs,
  LinearGradient,
  Path,
  Rect,
  Stop,
  SvgXml,
} from 'react-native-svg';
import { FIGMA_IMAGES } from '@/data/images';
import { icons } from '@/data/figmaIcons';
import { vectors } from '@/data/figmaVectors';
import {
  consumeMotion,
  MODAL_SCREENS,
  setNextMotion,
  TAB_SCREENS,
  type NavKind,
} from '@/theme/navMotion';

// Frame geometry, paint, copy and prototype destination in Figma coordinates.
export type Layer = {
  x: number;
  y: number;
  w: number;
  h: number;
  n?: string;
  c?: string;
  b?: string;
  bw?: number;
  r?: number;
  a?: number;
  t?: string;
  font?: string;
  z?: number;
  l?: number;
  sp?: number;
  align?: string;
  icon?: string;
  image?: string;
  crop?: { height: number; top: number };
  gradient?: [number, string][];
  vector?: string[];
  to?: string;
};
type Props = {
  id: string;
  layers: Layer[];
  tone: 'light' | 'dark';
  autoTo?: { to: string; delayMs: number };
};
const web = Platform.OS === 'web';
const fields: Record<string, number[]> = {
  S03: [9, 12],
  S04: [8, 11, 14],
  S07: [10],
  S13: [13, 16],
  S29: [3],
  S32: [5],
  S35: [5],
  S40: [19],
  S52: [8],
};
// [trackIndex, knobIndex, initiallyOn] for interactive toggle switches on new screens.
const switches: Record<string, [number, number, boolean][]> = {
  S14: [
    [22, 23, true],
    [28, 29, false],
  ],
  S17: [
    [16, 17, true],
    [22, 23, true],
    [28, 29, true],
    [34, 35, false],
  ],
  S30: [
    [8, 9, true],
    [14, 15, true],
    [20, 21, true],
    [26, 27, true],
    [32, 33, false],
  ],
};
// Each group starts with the initially selected layer. Changes are local to the prototype.
const choices: Record<string, number[][]> = {
  S02: [[9, 13]],
  S29: [[5, 7, 9, 11]],
  S31: [[4, 6, 8, 10]],
  S32: [[12, 18, 24]],
  S33: [[7, 9, 11]],
  S35: [
    [7, 9, 11],
    [27, 25, 29, 31],
  ],
  S39: [[13, 9, 17]],
  S72: [[9, 15, 21]],
  S75: [[6, 10, 16, 22]],
  S86: [[10, 13, 16]],
  S97: [[5, 3, 7]],
  S98: [[17, 15, 19]],
};
const toggles: Record<string, number[]> = {
  S04: [17],
  S11: [8, 12, 16, 20],
  S35: [44, 48, 52],
  S38: [14, 19, 24, 29],
  S39: [22, 27],
  S52: [16, 18, 20],
  S63: [15, 20],
  S100: [7, 14, 21],
};
const initiallyOff: Record<string, number[]> = {
  S11: [20],
  S38: [24, 29],
  S39: [27],
  S52: [16, 18, 20],
};

function Artwork({
  layer: o,
  index,
  tone,
}: {
  layer: Layer;
  index: number;
  tone: Props['tone'];
}) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const size = { width: o.w, height: o.h };
  if (o.n === 'Status Bar') {
    if (!web) return null;
    const color = tone === 'dark' ? '#1c2e31' : '#ffffff';
    return (
      <View
        style={{
          ...size,
          paddingHorizontal: 24,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text style={{ fontFamily: 'Inter_600SemiBold', fontSize: 14, color }}>
          9:41
        </Text>
        <SvgXml
          xml={vectors['Status Bar'].replace(/white/g, color)}
          width={66}
          height={14}
        />
      </View>
    );
  }
  if (o.image && o.crop)
    return (
      <View style={{ ...size, borderRadius: o.r, overflow: 'hidden' }}>
        <Image
          source={FIGMA_IMAGES[o.image]}
          resizeMode="cover"
          style={{
            width: o.w,
            height: o.h * o.crop.height,
            top: o.h * o.crop.top,
          }}
        />
      </View>
    );
  if (o.image && !o.gradient)
    return (
      <Image
        source={FIGMA_IMAGES[o.image]}
        resizeMode="cover"
        style={{
          width: o.w - 2 * (o.bw || 0),
          height: o.h - 2 * (o.bw || 0),
          borderRadius: o.r,
        }}
      />
    );
  if (o.icon) {
    const Icon = icons[o.icon];
    return <Icon size={o.w} color={o.c} strokeWidth={1.65} />;
  }
  if (o.n && vectors[o.n]) return <SvgXml xml={vectors[o.n]} {...size} />;
  if (o.vector)
    return (
      <Svg {...size}>
        {o.vector.map((d, i) => (
          <Path key={i} d={d} fill={o.c} fillRule="evenodd" />
        ))}
      </Svg>
    );
  if (o.gradient) {
    const name = 'shade' + uid + '_' + index;
    return (
      <>
        {o.image && (
          <Image
            source={FIGMA_IMAGES[o.image]}
            resizeMode="cover"
            style={{ ...size, borderRadius: o.r }}
          />
        )}
        <Svg {...size} style={{ position: 'absolute', top: 0, left: 0 }}>
          <Defs>
            <LinearGradient
              id={name}
              x1="0%"
              y1="0%"
              x2={o.image ? '100%' : '0%'}
              y2={o.image ? '0%' : '100%'}
            >
              {o.gradient.map(([offset, color], i) => (
                <Stop
                  key={i}
                  offset={offset}
                  stopColor={color.slice(0, 7)}
                  stopOpacity={parseInt(color.slice(7), 16) / 255}
                />
              ))}
            </LinearGradient>
          </Defs>
          <Rect {...size} rx={o.r || 0} fill={'url(#' + name + ')'} />
        </Svg>
      </>
    );
  }
  return null;
}

function InteractiveHitbox({
  layer: o,
  onPress,
}: {
  layer: Layer;
  onPress: () => void;
}) {
  const pressScale = useRef(new Animated.Value(1)).current;
  const pressBg = useRef(new Animated.Value(0)).current;

  const animatePress = (down: boolean) => {
    Animated.parallel([
      Animated.spring(pressScale, {
        toValue: down ? 0.97 : 1,
        speed: 40,
        bounciness: 4,
        useNativeDriver: !web,
      }),
      Animated.timing(pressBg, {
        toValue: down ? 1 : 0,
        duration: down ? 80 : 140,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const backgroundColor = pressBg.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(0, 110, 105, 0)', 'rgba(0, 110, 105, 0.10)'],
  });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={o.t || o.n}
      onPress={onPress}
      onPressIn={() => animatePress(true)}
      onPressOut={() => animatePress(false)}
      hitSlop={{
        top: Math.max(0, (44 - o.h) / 2),
        bottom: Math.max(0, (44 - o.h) / 2),
        left: Math.max(0, (44 - o.w) / 2),
        right: Math.max(0, (44 - o.w) / 2),
      }}
      style={[
        {
          position: 'absolute',
          left: o.x,
          top: o.y,
          width: o.w,
          height: Math.max(o.h, o.l || 0),
          borderRadius: o.r,
        },
        web
          ? ({
              cursor: 'pointer',
              outlineStyle: 'none',
            } as unknown as ViewStyle)
          : null,
      ]}
    >
      <Animated.View
        pointerEvents="none"
        style={{
          flex: 1,
          borderRadius: o.r || 8,
          backgroundColor,
          transform: [{ scale: pressScale }],
        }}
      />
    </Pressable>
  );
}

export function DesignScreen({ id, layers, tone, autoTo }: Props) {
  const maskPrefix = 'badge' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const router = useRouter();
  const fade = useRef(new Animated.Value(1)).current;
  const shiftX = useRef(new Animated.Value(0)).current;
  const shiftY = useRef(new Animated.Value(0)).current;
  const lastNavRef = useRef<{ target: string; ts: number }>({
    target: '',
    ts: 0,
  });
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const kind: NavKind = consumeMotion();
    const cfg =
      kind === 'tab'
        ? { fromOp: 0.92, fromX: 0, fromY: 0, dur: 120 }
        : kind === 'back'
          ? { fromOp: 0.8, fromX: -14, fromY: 0, dur: 200 }
          : kind === 'modal'
            ? { fromOp: 0.85, fromX: 0, fromY: 20, dur: 220 }
            : { fromOp: 0.75, fromX: 16, fromY: 0, dur: 220 };

    fade.setValue(cfg.fromOp);
    shiftX.setValue(cfg.fromX);
    shiftY.setValue(cfg.fromY);

    const anim = Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: cfg.dur,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: !web,
      }),
      Animated.timing(shiftX, {
        toValue: 0,
        duration: cfg.dur,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: !web,
      }),
      Animated.timing(shiftY, {
        toValue: 0,
        duration: cfg.dur,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: !web,
      }),
    ]);
    anim.start();
    return () => anim.stop();
  }, [id, fade, shiftX, shiftY]);

  useEffect(() => {
    if (!autoTo) return;
    autoTimerRef.current = setTimeout(() => {
      setNextMotion('push');
      router.replace(('/' + autoTo.to) as Parameters<typeof router.replace>[0]);
    }, autoTo.delayMs);
    return () => {
      if (autoTimerRef.current) {
        clearTimeout(autoTimerRef.current);
        autoTimerRef.current = null;
      }
    };
  }, [autoTo, router]);

  const { width, height } = useWindowDimensions();
  const safe = useSafeAreaInsets();
  const scale = Math.min(width / 390, Math.max(0.8, height / 844));
  const top = Math.max(0, safe.top - 44 * scale);
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [changed, setChanged] = useState<Record<number, boolean>>({});
  const [reveal, setReveal] = useState(false);
  const [digits, setDigits] = useState('234');
  const [checked, setChecked] = useState(false);
  const groups = choices[id] || [];
  const screenSwitches = switches[id] || [];
  const enabled = (i: number) =>
    !!changed[i] === !!initiallyOff[id]?.includes(i);
  const current = (group: number) => selected[group] ?? groups[group]?.[0];
  function navigate(to: string, layer?: Layer) {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    if (to === 'SET_VARIABLE') {
      setChanged({});
      setSelected({});
      return;
    }
    const now = Date.now();
    if (lastNavRef.current.target === to && now - lastNavRef.current.ts < 150) {
      return;
    }
    lastNavRef.current = { target: to, ts: now };

    if (to === 'BACK') {
      setNextMotion('back');
      if (router.canGoBack()) return router.back();
      const num = parseInt(id.slice(1), 10);
      return router.replace(num >= 21 ? '/s21' : '/s01');
    }

    const isBackButton =
      layer?.n === 'Button / Back' || layer?.n === 'Quay lại';
    const isBottomNavRegion = Boolean(layer && layer.y >= 740);
    const isTabHit = isBottomNavRegion && TAB_SCREENS.has(to);
    const isModalHit =
      MODAL_SCREENS.has(to) || (isBottomNavRegion && to === 's36');

    if (isTabHit) {
      if (id.toLowerCase() === to) return;
      setNextMotion('tab');
      return router.replace(('/' + to) as Parameters<typeof router.replace>[0]);
    }
    if (isBackButton) {
      setNextMotion('back');
      return TAB_SCREENS.has(to)
        ? router.replace(('/' + to) as Parameters<typeof router.replace>[0])
        : router.push(('/' + to) as Parameters<typeof router.push>[0]);
    }
    if (isModalHit) {
      setNextMotion('modal');
      return router.push(('/' + to) as Parameters<typeof router.push>[0]);
    }
    setNextMotion('push');
    router.push(('/' + to) as Parameters<typeof router.push>[0]);
  }
  function action(o: Layer, i: number) {
    const g = groups.findIndex((group) => group.includes(i));
    if (g >= 0)
      return () => {
        setSelected((prev) => ({ ...prev, [g]: i }));
        setChecked(false);
      };
    if (screenSwitches.some(([trackIdx]) => trackIdx === i))
      return () => setChanged((prev) => ({ ...prev, [i]: !prev[i] }));
    if (toggles[id]?.includes(i))
      return () => setChanged((prev) => ({ ...prev, [i]: !prev[i] }));
    if (o.t === 'Hiện') return () => setReveal(!reveal);
    if (id === 'S05' && o.n === 'Frame')
      return () =>
        setDigits((prev) =>
          layers[i + 1].t === '⌫'
            ? prev.slice(0, -1)
            : (prev + layers[i + 1].t).slice(0, 4),
        );
    if (id === 'S86' && i === 20)
      return () =>
        checked ? navigate('s87') : setChecked(true);
    if (id === 'S04' && i === 20 && !enabled(17)) return;
    if (id === 'S35' && [42, 46, 50].includes(i)) return;
    if (o.to) return () => navigate(o.to!, o);
  }
  function paint(original: Layer, i: number) {
    const o = { ...original };
    if (
      !web &&
      (layers[i - 1]?.n === 'Home Indicator' || o.n === 'Home Indicator Pill')
    )
      return null;
    if (id === 'S05') {
      if ([8, 10, 12].includes(i)) o.t = digits[(i - 8) / 2] || '';
      if (i === 14) {
        if (digits.length < 4) return null;
        Object.assign(o, layers[12], { x: 319, t: digits[3] });
      }
    }
    if (id === 'S02' && current(0) === 13) {
      if (i === 12) o.y += 83;
      if (i === 11 || i === 15)
        Object.assign(o, layers[i === 11 ? 15 : 11], {
          y: i === 11 ? 515 : 595,
        });
    }
    if (id === 'S04' && i === 18 && !enabled(17)) return null;
    if (id === 'S11') {
      if ([10, 14, 18].includes(i) && !enabled(i - 2)) return null;
      if (i === 21 && enabled(20))
        Object.assign(o, layers[10], { x: o.x + 5, y: o.y + 5 });
      if (i === 24)
        o.t = 'Tiếp tục với ' + toggles.S11.filter(enabled).length + ' chủ đề';
    }
    if (id === 'S35' && [45, 49, 53].includes(i) && !enabled(i - 1))
      return null;
    if (id === 'S38' && [18, 23, 28, 33].includes(i) && changed[i - 4]) {
      if (!enabled(i - 4)) return null;
      Object.assign(o, layers[18], { y: o.y });
    }
    if (id === 'S100')
      for (const j of toggles.S100)
        if (!enabled(j)) {
          if (i === j + 3) o.c = '#b6c4bf';
          if (i === j + 4) o.x -= 18;
        }
    for (const [trackIdx, knobIdx, initOn] of screenSwitches) {
      if (changed[trackIdx]) {
        const isNowOn = !initOn;
        if (i === trackIdx) o.c = isNowOn ? '#006e69ff' : '#a8b9b4ff';
        if (i === knobIdx) o.x += isNowOn ? 19 : -19;
      }
    }
    if (id === 'S86' && checked && i === 21) {
      o.t =
        current(0) === 10
          ? 'Chính xác!  ·  Tiếp tục'
          : 'Chưa đúng  ·  Xem bài học';
      o.x = 60;
      o.w = 270;
    }
    if (id === 'S32' && current(0) !== 12) {
      const active = current(0);
      if (i === 16 || i === active + 4) {
        const other = layers[i === 16 ? active + 4 : 16];
        Object.assign(o, other, { y: o.y + (o.h - other.h) / 2 });
      }
      if (i === 30) {
        o.t = 'Chọn ' + layers[active].n?.split(',')[0];
        o.x = 45;
        o.w = 300;
      }
    }
    if (id === 'S75' && current(0) !== 6 && (i === 7 || i === current(0) + 1)) {
      const other = layers[i === 7 ? current(0) + 1 : 7];
      o.icon = other.icon;
      o.c = other.c;
    }
    if (id === 'S98' && i === 5 && current(0) !== 17)
      o.t = current(0) === 15 ? 'THÁNG 12   /   2026' : 'CẢ NĂM   /   2026';
    if (id === 'S97' && i === 10 && current(0) !== 5)
      o.t =
        current(0) === 3
          ? 'rác đã thu gom trong 3 tháng'
          : 'rác đã thu gom trong năm';
    if (o.t === 'Hiện' && reveal) o.t = 'Ẩn';
    for (const [g, group] of groups.entries()) {
      const active = current(g);
      if (active === group[0] || id === 'S32') continue;
      const from =
        i >= active && i < active + (id === 'S39' ? 4 : 2)
          ? group[0] + i - active
          : i >= group[0] && i < group[0] + (id === 'S39' ? 4 : 2)
            ? active + i - group[0]
            : -1;
      if (from >= 0) {
        const sample = layers[from];
        o.c = sample.c;
        o.b = sample.b;
        o.bw = sample.bw;
        if (i === active && !o.c && !o.b) o.b = '#006e69';
      }
    }
    if (changed[i] && toggles[id]?.includes(i) && !o.image)
      o.c = enabled(i) ? '#daeee5' : '#e5e9e6';
    const pos: ViewStyle = {
      position: 'absolute',
      left: o.x,
      top: o.y,
      width: o.w,
      height: o.h,
      opacity: o.a,
    };
    if (o.t !== undefined) {
      const lineHeight = o.l || Math.max(o.h, (o.z || 14) * 1.2);
      const centered = o.align === 'CENTER';
      const extra = o.h <= lineHeight + 1 && o.h > 1 ? 8 : 2;
      const style = {
        ...pos,
        height: undefined,
        width: o.w + extra,
        left: o.x - (centered ? extra / 2 : o.align === 'RIGHT' ? extra : 0),
        top: o.y + (web && o.font?.startsWith('BeVietnam') ? 1 : 0),
        fontFamily: o.font,
        color: o.c,
        fontSize: o.z,
        lineHeight,
        letterSpacing: o.sp,
        includeFontPadding: false,
        textAlign: centered
          ? ('center' as const)
          : o.align === 'RIGHT'
            ? ('right' as const)
            : ('left' as const),
      };
      if (fields[id]?.includes(i)) {
        const placeholder = id === 'S32' || id === 'S35';
        const isMultiline = (id === 'S13' && i === 16) || (id === 'S52' && i === 8);
        return (
          <TextInput
            key={i}
            accessibilityLabel={layers[i - 1]?.n || o.t}
            autoCapitalize="none"
            multiline={isMultiline}
            secureTextEntry={o.t.startsWith('•') && !reveal}
            defaultValue={placeholder ? '' : o.t}
            placeholder={placeholder ? o.t : undefined}
            placeholderTextColor={o.c}
            style={[
              style,
              {
                padding: 0,
                width:
                  (o.t.startsWith('•')
                    ? 310
                    : Math.min(350, id === 'S29' ? 290 : 350)) - o.x,
                height: isMultiline ? Math.max(o.h + 16, lineHeight * 3) : lineHeight + 12,
                top: isMultiline ? o.y : o.y - 6,
                textAlignVertical: isMultiline ? 'top' : 'center',
                zIndex: 2,
              },
            ]}
          />
        );
      }
      return (
        <Text key={i} pointerEvents="none" style={style}>
          {o.t}
        </Text>
      );
    }
    // The badge is a photograph clipped by a vector, in two different coordinate spaces.
    if (o.vector && layers[i - 1]?.n === 'Mặt nạ ảnh') return null;
    const mask = layers[i - 1];
    if (o.image && mask?.vector) {
      const maskId = maskPrefix + i;
      return (
        <View key={i} pointerEvents="none" style={pos}>
          <Svg width={o.w} height={o.h}>
            <Defs>
              <ClipPath id={maskId}>
                {mask.vector.map((d, j) => (
                  <Path
                    key={j}
                    d={d}
                    transform={`translate(${mask.x - o.x} ${mask.y - o.y})`}
                  />
                ))}
              </ClipPath>
            </Defs>
            <SvgImage
              href={FIGMA_IMAGES[o.image]}
              width={o.w}
              height={o.h}
              preserveAspectRatio="xMidYMid slice"
              clipPath={'url(#' + maskId + ')'}
            />
          </Svg>
        </View>
      );
    }
    const art =
      o.icon || o.image || o.vector || o.gradient || vectors[o.n || ''];
    if (!art && !o.c && !o.b) return null;
    return (
      <View
        key={i}
        pointerEvents="none"
        style={[
          pos,
          {
            backgroundColor: art ? undefined : o.c,
            borderRadius: o.r,
            borderColor: o.b,
            borderWidth: o.b ? o.bw || 1 : 0,
          },
        ]}
      >
        {art ? <Artwork layer={o} index={i} tone={tone} /> : null}
      </View>
    );
  }
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: layers[0].c }}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: top,
        paddingBottom: Math.max(0, safe.bottom - 24 * scale),
      }}
    >
      <StatusBar style={tone} />
      <Animated.View
        style={{
          width: 390 * scale,
          height: 844 * scale,
          overflow: 'hidden',
          opacity: fade,
          transform: [{ translateX: shiftX }, { translateY: shiftY }],
        }}
      >
        <View
          style={{
            width: 390,
            height: 844,
            transformOrigin: 'top left',
            transform: [{ scale }],
          }}
        >
          {layers.map(paint)}
          {layers.map((o, i) => {
            const onPress = action(o, i);
            if (!onPress) return null;
            return <InteractiveHitbox key={i} layer={o} onPress={onPress} />;
          })}
        </View>
      </Animated.View>
    </ScrollView>
  );
}
