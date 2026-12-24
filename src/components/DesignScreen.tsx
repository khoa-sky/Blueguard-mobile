import { events, execute, state, type Event } from '@/data/prototype';
import auxiliary from '@/data/auxiliary.json';
import { Asset } from 'expo-asset';
import { controlState } from './controlState';
import { translate } from '@/data/translate';
import { useFocusEffect, useNavigation } from 'expo-router';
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
  type AccessibilityProps,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useViewport } from './useViewport';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Svg, {
  Circle,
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
  setNextMotion,
  TAB_SCREENS,
  type Motion,
} from '@/theme/navMotion';

// Frame geometry, paint, copy and prototype destination in Figma coordinates.
export type Layer = {
  x: number;
  y: number;
  w: number;
  sizeVar?: string;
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
  vertical?: boolean;
  arc?: [number, number, number];
  vector?: string[];
  bind?: string; bg?: string; visible?: string; stroke?: string; widthVar?: string; input?: boolean;
};
type Props = {
  id: string;
  layers: Layer[];
  resolveLayers?: (items: Layer[]) => Layer[];
  resolveEvents?: (items: Event[]) => Event[];
  tone: 'light' | 'dark';

};
const web = Platform.OS === 'web';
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
  if (o.arc) {
    const [start, end, inner] = o.arc;
    const center = o.w / 2;
    const radius = center * (1 + inner) / 2;
    return (
      <Svg {...size}>
        <Circle cx={center} cy={center} r={radius} fill="none" stroke={o.c}
          strokeWidth={center * (1 - inner)}
          strokeDasharray={[(end - start) * radius, 2 * Math.PI * radius]}
          transform={`rotate(${start * 180 / Math.PI} ${center} ${center})`} />
      </Svg>
    );
  }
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
                x2={o.image && !o.vertical ? '100%' : '0%'}
                y2={o.image && !o.vertical ? '0%' : '100%'}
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
  semantics,
  onPress,
}: {
  layer: Layer;
  semantics: AccessibilityProps;
  onPress: () => void;
}) {
  const pressScale = useRef(new Animated.Value(1)).current;
  const pressOpacity = useRef(new Animated.Value(0)).current;

  const animatePress = (down: boolean) => {
    Animated.parallel([
      Animated.spring(pressScale, {
        toValue: down ? 0.97 : 1,
        speed: 40,
        bounciness: 4,
        useNativeDriver: !web,
      }),
      Animated.timing(pressOpacity, {
        toValue: down ? 1 : 0,
        duration: down ? 80 : 140,
        useNativeDriver: !web,
      }),
    ]).start();
  };

  return (
    <Pressable
      accessibilityRole="button"
      {...semantics}
      aria-checked={semantics.accessibilityState?.checked}
      aria-selected={semantics.accessibilityState?.selected}
      aria-expanded={semantics.accessibilityState?.expanded}
      accessibilityLabel={translate(semantics.accessibilityLabel || o.t || o.n || '')}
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
          backgroundColor: 'rgba(0, 110, 105, 0.10)',
          opacity: pressOpacity,
          transform: [{ scale: pressScale }],
        }}
      />
    </Pressable>
  );
}

// Non-sensitive draft fields live for this demo session, including route remounts.
const drafts: Record<string, string> = {};

export function DesignScreen({ id, layers: source, tone, resolveLayers, resolveEvents }: Props) {
  const layers = resolveLayers ? resolveLayers(source) : source;
  const [note, setNote] = useState<string>();
  const maskPrefix = 'badge' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const router = useRouter();
  const navigation = useNavigation();
  const fade = useRef(new Animated.Value(1)).current;
  const shiftX = useRef(new Animated.Value(0)).current;
  const panelFade = useRef(new Animated.Value(1)).current;
  const [password, setPassword] = useState('BlueDemo26');
  const lastNavRef = useRef<{ target: string; ts: number }>({
    target: '',
    ts: 0,
  });
  useEffect(() => {
    const motion = consumeMotion();
    const slide = motion.type === 'moveLeft';
    fade.setValue(slide || !motion.ms ? 1 : 0);
    shiftX.setValue(slide ? 390 : 0);
    const anim = Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: motion.ms,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: !web,
      }),
      Animated.timing(shiftX, {
        toValue: 0,
        duration: motion.ms,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: !web,
      }),
    ]);
    anim.start();
    return () => anim.stop();
  }, [id, fade, shiftX]);

  const { width, height, onLayout } = useViewport();
  const safe = useSafeAreaInsets();
  const scale = Math.min(width / 390, Math.max(0.8, height / 844));
  const letterbox = height > 844 * scale + 1;
  const top = Math.max(0, safe.top - 44 * scale);
  function navigate(to: string, layer?: Layer, motion?: Motion) {
    const now = Date.now();
    if (lastNavRef.current.target === to && now - lastNavRef.current.ts < 150) {
      return;
    }
    lastNavRef.current = { target: to, ts: now };

    if (to === 'BACK') {
      if (router.canGoBack()) return router.back();
      const num = parseInt(id.slice(1), 10);
      return router.replace(num >= 21 ? '/s21' : '/s01');
    }

    setNextMotion(motion);
    const path = ('/' + to) as Parameters<typeof router.push>[0];
    if (TAB_SCREENS.has(to) && (layer?.y ?? 0) >= 740) router.replace(path);
    else router.push(path);
  }
  const [panel, setPanel] = useState<number>();
  const [, refresh] = React.useReducer((x: number) => x + 1, 0);
  const page = Number(id.slice(1));
  const sheet = panel ? auxiliary[panel - 101] : undefined;

  function dispatch(event: Event) {
    if (page === 52 && !panel && event.n === 'Lưu ghi chú' && note !== undefined) drafts.note = note;
    execute(event.actions, (kind, target, motion) => {
      if (kind === 'CLOSE') return setPanel(undefined);
      if (kind === 'BACK') {
        if (panel) return setPanel(undefined);
        return navigate('BACK');
      }
      if (!target) return;
      // Figma alternates two identical OTP frames to restart its countdown.
      if (page === 5 && (target === 109 || target === 5)) return;
      if (target > 100) {
        panelFade.setValue(0);
        setPanel(target);
        Animated.timing(panelFade, {
          toValue: 1, duration: motion?.ms ?? 200,
          easing: Easing.out(Easing.cubic), useNativeDriver: !web,
        }).start();
        return;
      }
      setPanel(undefined);
      const dest = 's' + String(target).padStart(2, '0');
      if (page === 100 && target === 3) {
        // Logout must remove every account route, including earlier tabs.
        for (const field of Object.keys(drafts)) delete drafts[field];
        setNextMotion(motion);
        const stack = navigation.getState();
        if (!stack) return;
        navigation.dispatch({
          type: 'RESET',
          payload: {
            ...stack,
            index: 0,
            routes: [{ name: stack.routes[stack.index].name, params: { screenId: dest } }],
          },
        });
        return;
      }
      if (event.delay) {
        setNextMotion(motion);
        router.replace(('/' + dest) as Parameters<typeof router.replace>[0]);
      } else if (page !== target) navigate(dest, event, motion);
    });
    refresh();
  }

  const callback = useRef(dispatch);
  callback.current = dispatch;
  const otpExpired = page === 5 && state['4084:37'] === 0;
  useFocusEffect(React.useCallback(() => {
    refresh();
    if (panel || otpExpired) return;
    const timer = events[page - 1].find(e => e.delay);
    if (!timer) return;
    const handle = setInterval(() => {
      callback.current(timer);
      if (page !== 5 || !state['4084:37']) clearInterval(handle);
    }, timer.delay! * 1000);
    return () => clearInterval(handle);
  }, [page, panel, otpExpired]));

  function hotspots(index: number) {
    const original = events[index - 1];
    const items = index === page && resolveEvents ? resolveEvents(original) : original;
    return items.map((e, i) => {
      if (e.delay || (e.visible && !state[e.visible])) return null;
      const semantics = controlState(index, e);
      if (!semantics) return null;
      const layer = e.n === 'Mật khẩu' ? {...e, x: 300, w: 70} : e;
      return <InteractiveHitbox key={i} layer={layer} semantics={semantics} onPress={() => dispatch(e)} />;
    });
  }
  function paint(original: Layer, i: number, siblings: Layer[]) {
    if (original.visible && !state[original.visible]) return null;
    const o = { ...original };
    if (o.bind) o.t = String(state[o.bind] ?? o.t ?? '');
    if (o.sizeVar) o.z = Number(state[o.sizeVar] ?? o.z);
    if (o.bg) o.c = String(state[o.bg] ?? o.c);
    if (o.stroke) o.b = String(state[o.stroke] ?? o.b);
    if (o.widthVar) o.w = Number(state[o.widthVar] ?? o.w);
    if (!web && (siblings[i - 1]?.n === 'Home Indicator' || o.n === 'Home Indicator Pill')) return null;
    const isNote = id === 'S52' && siblings === layers;
    const editedNote = note ?? drafts.note;
    const isEnglish = !!state['4084:72'];
    if (o.t !== undefined) {
      const text = o.t;
      o.t = id === 'S100' && text === 'Tiếng Việt' && isEnglish ? 'English' :
        id === 'S02' && text === 'Tiếng Việt' ? text : translate(text);
      if (isNote && text.endsWith('/ 500')) {
        const sample = source.find(item => item.input)?.t || '';
        o.t = (editedNote ?? translate(sample)).length + ' / 500';
      }
      if (id === 'S41' && text.startsWith('Chòi cứu hộ số 2')) {
        const place = drafts.location?.trim() || translate('Chòi cứu hộ số 2');
        o.t = place + '   ·   ' + state['4084:126'] + (isEnglish ? ' photos' : ' ảnh');
        o.w = 300;
      }
      if (id === 'S41' && text.startsWith('Rác dọc mép triều') && drafts.note !== undefined) {
        o.t = drafts.note.trim().replace(/\s+/g, ' ') || '—';
        o.x = 149;
        o.w = 196;
      }
      if (!o.input && text === 'Alex Nguyễn' && drafts.name) o.t = drafts.name;
      if (!o.input && !o.bind && siblings === layers && text === 'alex@blueguard.vn' && drafts.email) o.t = drafts.email;
    }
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
      if (o.input) {
        const passwordField = o.bind === '2607:3243' || o.bind === '2607:3699';
        const placeholder = id === 'S32' || id === 'S35';
        const isMultiline = isNote || (id === 'S13' && original.t?.includes('\n') === true);
        const field = isNote ? 'note' : id === 'S40' ? 'location' :
          original.t === 'Alex Nguyễn' ? 'name' : original.t?.includes('@') ? 'email' : id + ':' + o.y;
        const value = passwordField ? password : (isNote ? editedNote : drafts[field]) ?? (placeholder ? '' : o.t);
        return (
          <TextInput
            key={i}
            accessibilityLabel={translate(siblings[i - 1]?.n || original.t || '')}
            autoCapitalize="none"
            multiline={isMultiline}
            secureTextEntry={o.t.startsWith('•')}
            value={value}
            maxLength={isNote ? 500 : undefined}
            onChangeText={value => {
              if (passwordField) return setPassword(value);
              if (isNote) return setNote(value);
              drafts[field] = value;
              refresh();
            }}
            placeholder={placeholder ? o.t : undefined}
            placeholderTextColor={o.c}
            style={[
              style,
              {
                padding: 0,
                width:
                  (passwordField
                    ? 310
                    : Math.min(350, id === 'S29' ? 290 : 350)) - o.x,
                height: isNote ? 155 : isMultiline ? Math.max(o.h + 16, lineHeight * 3) : lineHeight + 12,
                top: isMultiline ? o.y : o.y - 6,
                textAlignVertical: isMultiline ? 'top' : 'center',
                zIndex: 2,
              },
            ]}
          />
        );
      }
      return (
        <Text key={i} pointerEvents="none" style={style}
          numberOfLines={Math.max(1, Math.round(o.h / lineHeight))}
          adjustsFontSizeToFit minimumFontScale={0.82}>
          {o.t}
        </Text>
      );
    }
    // The badge is a photograph clipped by a vector, in two different coordinate spaces.
    if (o.vector && siblings[i - 1]?.n === 'Mặt nạ ảnh') return null;
    const mask = siblings[i - 1];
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
              href={web ? Asset.fromModule(FIGMA_IMAGES[o.image] as number).uri : FIGMA_IMAGES[o.image]}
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
      o.arc || o.icon || o.image || o.vector || o.gradient || vectors[o.n || ''];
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
      onLayout={onLayout}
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
      <StatusBar style={letterbox ? 'dark' : tone} />
      <Animated.View
        style={{
          width: 390 * scale,
          height: 844 * scale,
          overflow: 'hidden',
          opacity: fade,
          transform: [{ translateX: shiftX }],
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
          {hotspots(page)}
          {panel && sheet ? (
            <Animated.View style={{ opacity: panelFade, position: 'absolute', inset: 0, zIndex: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.38)' }}>
              {sheet.width < 390 && <Pressable accessibilityLabel="Đóng" style={{ position:'absolute', inset: 0 }} onPress={() => setPanel(undefined)} />}
              <View style={{width:sheet.width,height:sheet.height,overflow:'hidden',borderRadius:sheet.width < 390 ? 20 : 0}}>
                {(sheet.layers as unknown as Layer[]).map(paint)}
                {panel === 111 && <TextInput
                  accessibilityLabel={translate('Chú thích ảnh')}
                  style={{position:'absolute', left:35, top:170, width:280,height:42,backgroundColor:'#fff',padding:0}}
                  maxLength={55}
                  value={translate(String(state['4084:120']))}
                  onChangeText={value => {
                    state['4084:122'] = state['4084:120'];
                    state['4084:120'] = value;
                    state['4084:131'] = value.length;
                    refresh();
                  }}
                />}
                {hotspots(panel)}
              </View>
            </Animated.View>
          ) : null}
        </View>
      </Animated.View>
    </ScrollView>
  );
}
