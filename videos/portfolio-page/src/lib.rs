//! A 9:16 portfolio page film for wahyuikbal.com.
//!
//! The page sits on an isometric three-quarter plane while its content reveals
//! word by word, then the whole page rotates forward and to the right until it
//! faces the viewer flat. Everything is drawn as SVG each frame; the projected
//! page matrix and the word timelines do the motion.
use fframes::{
    AudioMap, Color, Duration, FFramesContext, FontQuery, Frame, Scale, Svgr, Transform,
    Video, animation::{Easing, KeyFramesAnimation},
    include_media_dir,
};

include_media_dir!(pub struct PortfolioPageMedia, "media");

pub const WIDTH: usize = 1080;
pub const HEIGHT: usize = 1920;

const BG: &str = "#FAFAFA";
const INK: &str = "#111111";
const MUTED: &str = "#666666";
const LABEL: &str = "#888888";
const LIGHT: &str = "#999999";
const HAIRLINE: &str = "#E5E5E5";
const DIVIDER: &str = "#EAEAEA";
const ICON_BG: &str = "#18181B";
const BLUE: &str = "#4C7DFF";

const SANS: &str = "Inter";
const SERIF: &str = "Newsreader";

const PAGE_LEFT: f32 = 230.0;
const PAGE_RIGHT: f32 = 850.0;
const CONTENT_LEFT: f32 = 390.0;
const CENTER_X: f64 = 540.0;
const CENTER_Y: f64 = 960.0;
const PAGE_SCALE: f64 = 1.02;

/// Orthographic projection of the page plane posed in 3D, as an SVG matrix.
///
/// The page starts rotated about Y (turned to the right) and X (leaning back),
/// with a slight roll; the projection compresses those axes the way a
/// three-quarter isometric board does. The `z` axis is dropped because the page
/// is a flat plane; orthographic projection keeps the mapping affine, which SVG
/// can draw directly.
fn page_transform(pitch_deg: f32, yaw_deg: f32, roll_deg: f32) -> String {
    let (sin_pitch, cos_pitch) = pitch_deg.to_radians().sin_cos();
    let (sin_yaw, cos_yaw) = yaw_deg.to_radians().sin_cos();
    let (sin_roll, cos_roll) = roll_deg.to_radians().sin_cos();

    let a = cos_yaw * cos_roll;
    let b = cos_yaw * sin_roll;
    let c = sin_pitch * sin_yaw * cos_roll - cos_pitch * sin_roll;
    let d = sin_pitch * sin_yaw * sin_roll + cos_pitch * cos_roll;

    let a = a as f64;
    let b = b as f64;
    let c = c as f64;
    let d = d as f64;
    let e = CENTER_X - (a * CENTER_X + c * CENTER_Y);
    let f = CENTER_Y - (b * CENTER_X + d * CENTER_Y);
    format!("matrix({a} {b} {c} {d} {e} {f})")
}

#[derive(Clone, Copy)]
enum Align {
    Left,
    Right,
}

#[derive(Clone, Copy)]
struct TextStyle {
    family: &'static str,
    size: usize,
    weight: u16,
    fill: Color,
}

impl TextStyle {
    const fn sans(size: usize, weight: u16, fill: &str) -> Self {
        Self { family: SANS, size, weight, fill: Color::hex(fill) }
    }

    const fn serif(size: usize, weight: u16, fill: &str) -> Self {
        Self { family: SERIF, size, weight, fill: Color::hex(fill) }
    }
}

struct WordAnim {
    opacity: KeyFramesAnimation<f32>,
    rise: KeyFramesAnimation<f32>,
    blur: KeyFramesAnimation<f32>,
}

struct Line {
    id: usize,
    words: Vec<&'static str>,
    x: f32,
    y: f32,
    align: Align,
    style: TextStyle,
    anims: Vec<WordAnim>,
}

fn word_animations(count: usize, start: f32, stagger: f32) -> Vec<WordAnim> {
    (0..count)
        .map(|i| {
            let at = start + i as f32 * stagger;
            WordAnim {
                opacity: fframes::timeline!(at at, duration 0.45, animate 0.0_f32 => 1.0_f32, Easing::EaseOut),
                rise: fframes::timeline!(at at, duration 0.55, animate 6.0_f32 => 0.0_f32, Easing::EaseOut),
                blur: fframes::timeline!(at at, duration 0.55, animate 8.0_f32 => 0.0_f32, Easing::EaseOut),
            }
        })
        .collect()
}

fn line(
    id: usize,
    words: &[&'static str],
    x: f32,
    y: f32,
    align: Align,
    style: TextStyle,
    start: f32,
    stagger: f32,
) -> Line {
    Line {
        id,
        words: words.to_vec(),
        x,
        y,
        align,
        style,
        anims: word_animations(words.len(), start, stagger),
    }
}

pub struct PortfolioPageVideo<'a> {
    pub media: &'a PortfolioPageMedia,
    lines: Vec<Line>,
}

impl<'a> PortfolioPageVideo<'a> {
    pub fn new(media: &'a PortfolioPageMedia, _title: &str) -> Self {
        let headline = TextStyle::sans(80, 700, INK);
        let bio = TextStyle::sans(27, 400, MUTED);
        let label = TextStyle::sans(21, 500, LABEL);
        let row = TextStyle::sans(24, 400, INK);
        let date = TextStyle::sans(20, 400, LABEL);
        let soft = TextStyle::sans(22, 400, LIGHT);
        let quote = TextStyle::serif(34, 400, INK);
        let attribution = TextStyle::serif(22, 400, MUTED);

        let lines = vec![
            line(0, &["Hi,", "I'm", "Wahyu."], PAGE_LEFT, 440.0, Align::Left, headline, 1.80, 0.04),
            line(1, &["An", "AI/ML", "Engineer", "from", "Surabaya."], PAGE_LEFT, 505.0, Align::Left, bio, 2.05, 0.04),
            line(2, &["I", "help", "growing", "and", "enterprise", "companies"], PAGE_LEFT, 545.0, Align::Left, bio, 2.25, 0.04),
            line(3, &["build", "practical", "AI", "solutions", "that", "actually", "work."], PAGE_LEFT, 585.0, Align::Left, bio, 2.45, 0.04),
            line(4, &["Work"], PAGE_LEFT, 720.0, Align::Left, label, 3.50, 0.04),
            line(5, &["Insignia.ai,", "ML", "Engineer"], CONTENT_LEFT, 785.0, Align::Left, row, 3.65, 0.04),
            line(6, &["Present"], PAGE_RIGHT, 785.0, Align::Right, date, 3.73, 0.04),
            line(7, &["Perfect10.ai,", "AI/ML", "Engineer"], CONTENT_LEFT, 830.0, Align::Left, row, 3.82, 0.04),
            line(8, &["Previously"], PAGE_RIGHT, 830.0, Align::Right, date, 3.90, 0.04),
            line(9, &["TechFusion,", "Founder", "&", "Lead"], CONTENT_LEFT, 875.0, Align::Left, row, 3.99, 0.04),
            line(10, &["Present"], PAGE_RIGHT, 875.0, Align::Right, date, 4.07, 0.04),
            line(11, &["Open", "source"], PAGE_LEFT, 1000.0, Align::Left, label, 5.00, 0.04),
            line(12, &["nakama,", "AI", "workspace", "for", "team", "agents"], CONTENT_LEFT, 1055.0, Align::Left, row, 5.13, 0.04),
            line(13, &["Fastapi-AI-Production-Template,", "ML", "starter"], CONTENT_LEFT, 1098.0, Align::Left, row, 5.37, 0.04),
            line(14, &["More", "on", "GitHub", "→"], CONTENT_LEFT, 1143.0, Align::Left, soft, 5.65, 0.04),
            line(15, &["Find", "me"], PAGE_LEFT, 1270.0, Align::Left, label, 6.30, 0.04),
            line(16, &["GitHub,", "@wahyudesu"], CONTENT_LEFT, 1325.0, Align::Left, row, 6.43, 0.04),
            line(17, &["LinkedIn,", "@wahyuikbalmaulana"], CONTENT_LEFT, 1369.0, Align::Left, row, 6.63, 0.04),
            line(18, &["Email,", "why@wahyuikbal.com"], CONTENT_LEFT, 1413.0, Align::Left, row, 6.83, 0.04),
            line(19, &["“The", "people", "who", "are", "crazy", "enough"], PAGE_LEFT, 1600.0, Align::Left, quote, 7.85, 0.045),
            line(20, &["to", "think", "they", "can", "change", "the", "world"], PAGE_LEFT, 1640.0, Align::Left, quote, 8.12, 0.045),
            line(21, &["are", "the", "ones", "who", "do.”"], PAGE_LEFT, 1680.0, Align::Left, quote, 8.44, 0.045),
            line(22, &["—", "Steve", "Jobs"], PAGE_LEFT, 1726.0, Align::Left, attribution, 9.20, 0.04),
        ];

        Self { media, lines }
    }

    fn render_line<'b>(
        line: &Line,
        frame: &mut Frame,
        ctx: &FFramesContext<'b, '_>,
        defs: &mut Vec<Svgr<'b>>,
        body: &mut Vec<Svgr<'b>>,
    ) {
        let font = FontQuery {
            family: line.style.family,
            size: line.style.size,
            weight: line.style.weight,
            ..Default::default()
        };
        // A trailing or lone space can measure as zero, so derive the advance from "n n".
        let space = frame
            .text_width(ctx, font, "n n")
            .zip(frame.text_width(ctx, font, "n"))
            .map(|(both, one)| both.saturating_sub(2 * one) as f32)
            .filter(|space| *space > 0.5)
            .unwrap_or(line.style.size as f32 * 0.26)
            .max(line.style.size as f32 * 0.24);
        let widths: Vec<f32> = line
            .words
            .iter()
            .map(|word| frame.text_width(ctx, font, word).unwrap_or(word.len() * line.style.size / 2) as f32)
            .collect();
        let total = widths.iter().sum::<f32>() + space * (line.words.len().saturating_sub(1)) as f32;
        let mut x = match line.align {
            Align::Left => line.x,
            Align::Right => line.x - total,
        };

        for (i, word) in line.words.iter().enumerate() {
            let anim = &line.anims[i];
            let opacity = frame.animate(&anim.opacity);
            let rise = frame.animate(&anim.rise);
            let blur = frame.animate(&anim.blur);
            let filter_id = format!("w{}-{i}", line.id);
            let url = format!("url(#{filter_id})");

            defs.push(fframes::svgr!(
                <filter id={filter_id.clone()} x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation={blur} />
                </filter>
            ));
            body.push(fframes::svgr!(
                <g opacity={opacity} transform={Transform::translate(0.0, rise)} filter={url}>
                    <text
                        x={x}
                        y={line.y}
                        font-family={line.style.family}
                        font-size={line.style.size as f32}
                        font-weight={line.style.weight}
                        fill={line.style.fill}
                    >
                        {*word}
                    </text>
                </g>
            ));
            x += widths[i] + space;
        }
    }
}

impl std::fmt::Debug for PortfolioPageVideo<'_> {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.debug_struct("PortfolioPageVideo").field("lines", &self.lines.len()).finish()
    }
}

impl Video for PortfolioPageVideo<'_> {
    const FPS: usize = 30;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::hex(BG);

    fn duration(&self) -> Duration<'_> {
        Duration::Seconds(16.0)
    }

    fn audio(&self) -> AudioMap<'_> {
        AudioMap::none()
    }

    fn render_frame<'a>(&'a self, mut frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        // The page holds its isometric pose while every block appears, then the
        // camera settles it forward and to the right over five seconds.
        let pitch = frame.animate(&fframes::timeline!(
            at 9.60, duration 5.0, animate 21.0_f32 => -0.003_f32, Easing::EaseInOut,
        ));
        let yaw = frame.animate(&fframes::timeline!(
            at 9.60, duration 5.2, animate 32.0_f32 => 0.003_f32, Easing::EaseInOut,
        ));
        let roll = frame.animate(&fframes::timeline!(
            at 9.50, duration 4.8, animate -7.0_f32 => -0.003_f32, Easing::EaseInOut,
        ));

        let mut defs = Vec::new();
        let mut body = Vec::new();
        for line in &self.lines {
            Self::render_line(line, &mut frame, ctx, &mut defs, &mut body);
        }

        let border_scale = frame.animate(&fframes::timeline!(
            at 0.0, duration 0.95,
            animate Transform::scale((1.0_f64, 0.28_f64)) => Transform::scale((1.0_f64, 1.0_f64)),
            Easing::EaseInOut,
        ));
        let hatch_opacity = frame.animate(&fframes::timeline!(
            at 0.30, duration 0.8, animate 0.0_f32 => 1.0_f32, Easing::EaseOut,
        ));
        let icon_scale = frame.animate(&fframes::timeline!(
            at -0.06,
            animate 0.001_f32 => 1.0_f32,
            Easing::Spring { mass: 1.0, stiffness: 300.0, damping: 20.0 },
        ));
        let smile_draw = frame.animate(&fframes::timeline!(
            at 0.45, duration 1.0, animate 75.4_f32 => 0.0_f32, Easing::EaseInOut,
        ));
        let smile_face = frame.animate(&fframes::timeline!(
            at 1.25, duration 0.35, animate 0.0_f32 => 1.0_f32, Easing::EaseOut,
        ));
        let divider_width = frame.animate(&fframes::timeline!(
            at 7.50, duration 0.65, animate 0.5_f32 => 620.0_f32, Easing::EaseInOut,
        ));

        fframes::svgr!(
            <svg xmlns="http://www.w3.org/2000/svg" viewBox={format!("0 0 {WIDTH} {HEIGHT}")} width={WIDTH} height={HEIGHT}>
                <rect width={WIDTH} height={HEIGHT} fill={BG} />
                <defs>
                    <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                        <line x1="0" y1="0" x2="0" y2="7" stroke={HAIRLINE} stroke-width="1" />
                    </pattern>
                    {defs}
                </defs>

                <g transform={page_transform(pitch, yaw, roll)}>
                    <g transform={Transform {
                        translate_x: CENTER_X * (1.0 - PAGE_SCALE),
                        translate_y: CENTER_Y * (1.0 - PAGE_SCALE),
                        scale: Scale { x: PAGE_SCALE, y: PAGE_SCALE },
                        ..Default::default()
                    }}>
                        <g transform={border_scale}>
                            <rect x="168" y="0" width="12" height={HEIGHT} fill="url(#hatch)" opacity={hatch_opacity} />
                            <rect x="900" y="0" width="12" height={HEIGHT} fill="url(#hatch)" opacity={hatch_opacity} />
                            <rect x="168" y="0" width="1" height={HEIGHT} fill={HAIRLINE} />
                            <rect x="180" y="0" width="1" height={HEIGHT} fill={HAIRLINE} />
                            <rect x="900" y="0" width="1" height={HEIGHT} fill={HAIRLINE} />
                            <rect x="912" y="0" width="1" height={HEIGHT} fill={HAIRLINE} />
                        </g>

                        <g transform={Transform::translate(248.0, 268.0)}>
                            <g transform={Transform::scale(icon_scale)}>
                                <g transform={Transform::translate(-248.0, -268.0)}>
                                    <rect x="230" y="250" width="36" height="36" rx="10" fill={ICON_BG} />
                                    <rect x="240.5" y="262.5" width="15" height="12.5" rx="4.5" fill={BLUE} />
                                    <circle cx="248" cy="257.6" r="1.4" fill={BLUE} />
                                    <rect x="247.2" y="258.4" width="1.6" height="3.5" fill={BLUE} />
                                    <circle cx="244.4" cy="268.4" r="1.05" fill={ICON_BG} />
                                    <circle cx="251.6" cy="268.4" r="1.05" fill={ICON_BG} />
                                    <path d="M244.6 271.4 Q248 273.6 251.4 271.4" stroke={ICON_BG} stroke-width="1.2" stroke-linecap="round" fill="none" />
                                </g>
                            </g>
                        </g>

                        <g>
                            <circle cx="838" cy="268" r="12" fill="none" stroke={INK} stroke-width="1.6"
                                stroke-linecap="round" stroke-dasharray="75.4" stroke-dashoffset={smile_draw} />
                            <g opacity={smile_face}>
                                <circle cx="834.2" cy="265.2" r="1.15" fill={INK} />
                                <path d="M840 265.2 L843.8 265.2" stroke={INK} stroke-width="1.5" stroke-linecap="round" />
                                <path d="M833 271.6 Q838 275.8 843 271.6" stroke={INK} stroke-width="1.6" stroke-linecap="round" fill="none" />
                            </g>
                        </g>

                        {body}

                        <rect x={PAGE_LEFT} y="1520" width={divider_width} height="1" fill={DIVIDER} />
                    </g>
                </g>
            </svg>
        )
    }
}
