export const profile = {
  name: "[学生姓名]",
  school: "[学校与专业]",
  city: "[所在城市]",
  email: "[邮箱]",
  graduation: "[毕业年份]",
  statementEn: "I work across branding, moving image and generative AI, turning ideas into visual stories that can be seen, felt and experienced.",
};

export const projects = [
  { slug: "f1", number: "01", homeTitle: "F1 / Beyond the Limit", keywords: ["Speed", "Motion", "Data", "Cinematic"], capabilities: ["Motion Direction", "Generative Visuals", "Dynamic Composition"] },
  { slug: "nike", number: "02", homeTitle: "Nike / Before They React", keywords: ["Movement", "Identity", "Campaign", "Energy"], capabilities: ["Brand Thinking", "Art Direction", "Campaign System"] },
  { slug: "dimoo", number: "03", homeTitle: "DIMOO / Fold the Night", keywords: ["Dream", "Story", "Character", "AIGC Film"], capabilities: ["Storytelling", "Storyboard", "AIGC Film Workflow"] },
];

export const capabilities = {
  process: ["Research", "Concept", "Prompt & Experiment", "Selection", "Design System", "Motion / Interaction", "Final Output"],
  skills: [
    { title: "Concept & Research", description: "Translate cultural and audience insight into one precise creative territory." },
    { title: "Art Direction", description: "Control composition, light, material, typography and the rules that hold a world together." },
    { title: "AIGC Image Generation", description: "Build repeatable prompt structures and reference systems across many frames." },
    { title: "Prompt Iteration", description: "Change one variable at a time; document what failed, what held, and why." },
    { title: "Visual Selection", description: "Curate against narrative, anatomical, brand and continuity criteria—not novelty." },
    { title: "Storyboard & Motion", description: "Turn still exploration into shots, rhythm, sound cues and executable sequences." },
    { title: "Brand System", description: "Extend one idea across formats without losing the original strategic signal." },
    { title: "Prototyping", description: "Make the concept tangible through motion, interaction and responsive interfaces." },
  ],
};

type MetaItem = { label: string; value: string };
export type ProjectDetail = {
  slug: string;
  type: string;
  title: string;
  subtitle: string;
  declaration: string;
  meta: MetaItem[];
};

const commonMeta = (role: string, tools: string, duration: string): MetaItem[] => [
  { label: "Project type", value: "Academic / Personal Concept Project" },
  { label: "Year", value: "[项目时间]" },
  { label: "Role", value: role },
  { label: "Duration", value: duration },
  { label: "Tools", value: tools },
];

export type StoryboardShot = { number: string; time: string; title: string; frame: string; camera: string; sound: string; note: string; missing?: boolean };

const dimooShots: StoryboardShot[] = [
  ["01", "00:00–02.2", "The corner lifts", "The upper-right night sky lifts like deep-blue paper; a thin dawn edge appears.", "Extreme close-up; hold 0.6s, then push in.", "First paper rustle; distant night wind.", "The impossible material rule must read in the first three seconds."],
  ["02", "00:02.2–04.0", "05:59", "A bedside clock shows 05:59 while reflected starlight fades.", "Macro eye-level slide.", "Electrical hum; first distant bird.", "Explain dawn without subtitles."],
  ["03", "00:04.0–06.3", "The decision", "DIMOO catches the loose corner, looks to the sleeping girl, then to dawn.", "Medium close-up; restrained arc move.", "One celesta note.", "Use eye-line, not dialogue."],
  ["04", "00:06.3–08.5", "Hold the material", "Two hands grip the night; soft creases form and stardust rolls along them.", "Hand and crease macro tracking.", "Paper, velvet and fine-grain texture.", "Hand contact must remain accurate."],
  ["05", "00:08.5–11.8", "The first fold", "Across the city, the entire night folds diagonally. Moon and cloud move with it.", "Ultra-wide; slow pull-back.", "Low air movement; soft bell at the moon.", "City remains fixed. This is the first visual climax."],
  ["06", "00:11.8–14.8", "Night enters the room", "Blue reflection crosses the ceiling and the sleeping girl as the fold reaches inside.", "Interior wide falling to a face detail.", "Soft strings enter.", "Reconnect the spectacle to the person."],
  ["07", "00:14.8–17.8", "Second fold", "The celestial sheet becomes a long rectangle; dawn fills everything uncovered.", "Top-down, right-to-left fold.", "Two soft crease clicks.", "Keep the geometry simple and derivable."],
  ["08", "00:17.8–20.0", "Keep the night", "Final folds create a 4 cm blue square with breathing starlight at its edge.", "One continuous macro move.", "Music subtracts; only folding remains.", "Universe scale returns to a tactile object."],
  ["09", "00:20.0–22.8", "The walk", "DIMOO carries the glowing square from sill to bed.", "Low follow shot at character scale.", "Tiny footsteps and cloth.", "No running or exaggerated performance."],
  ["10", "00:22.8–24.8", "Press the pocket flat", "The square enters the girl’s pocket; DIMOO gently presses the edge flat.", "Contact close-up; breathing moves the cloth.", "Near-field cloth and one breath.", "Emotional center. Prioritize real fabric deformation."],
  ["11", "00:24.8–26.4", "06:00", "The clock changes; dawn fills the room. DIMOO is still, the girl wakes.", "Match cut and quiet side medium shot.", "Birds clarify; warm chord.", "Transition without flash or spectacle."],
  ["12", "00:26.4–28.2", "Reopen", "The girl opens one corner; a miniature night returns to her eyes and ceiling.", "Hands to eye extreme close-up.", "VO: ‘Dreams do not disappear.’",
    "Only one corner opens—no second climax."],
  ["13", "00:28.2–30.0", "Final message", "Deep blue end frame with the square glowing softly in one corner.", "Locked composition with vertical-safe area.", "VO: ‘They are simply kept safe.’",
    "Use approved brand/product assets only in a real production."],
].map(([number, time, title, frame, camera, sound, note]) => ({ number, time, title, frame, camera, sound, note }));

for (let index = 14; index <= 20; index += 1) {
  dimooShots.push({ number: String(index).padStart(2, "0"), time: "[待确认]", title: "Storyboard frame needed", frame: "The referenced 20-frame storyboard image was not embedded in the supplied documents.", camera: "[机位待补]", sound: "[声音待补]", note: "Replace this slot with the approved frame and execution notes.", missing: true });
}

export const projectDetails = {
  f1: {
    slug: "f1", type: "60-second AIGC concept film", title: "F1", subtitle: "Beyond the Limit", declaration: "Speed as a language of judgement, trust and collective precision.",
    meta: commonMeta("Creative Direction / Script / Storyboard / AIGC Workflow", "[使用工具]", "60 sec / 28 shots"),
    overview: [
      { label: "Context", text: "An original F1-culture concept film—not a team or driver promotion—shifting attention from speed spectacle to the system behind it." },
      { label: "Challenge", text: "Make teamwork present from the first second while keeping the first three seconds visually immediate and the racing language credible." },
      { label: "My role", text: "[个人职责] — concept, narrative system, 28-shot direction, asset bible, prompt logic and continuity criteria." },
      { label: "Design goal", text: "Use the surface thrill of lights-out, rain and pit work to reveal a deeper story about coordinated decisions under pressure." },
    ],
    conceptZh: "速度不是模糊，而是被压缩的时间、方向和决策。", conceptEn: "Speed is not blur. It is compressed time, direction and decision.",
    research: [
      { title: "Telemetry", text: "Turn data into tension: values appear only when a decision is being made." },
      { title: "Tire & carbon", text: "Build tactility through contact, deformation, water and controlled specular light." },
      { title: "Track geometry", text: "Use arcs, braking points and lines as compositional pressure—not decoration." },
      { title: "Radio & breath", text: "Let sound connect the single body in the cockpit to the team beyond the frame." },
      { title: "Number systems", text: "Precision comes through repetition, scale and alignment, never random ‘tech’ overlays." },
    ],
    sequence: [
      { time: "00–10", title: "Silence", note: "Faceplate reflections, breath, hands, unseen preparation." },
      { time: "10–24", title: "Lights out", note: "A hard sound cut turns waiting into directional force." },
      { time: "24–40", title: "Risk / Rain", note: "Control breaks; every corner becomes a choice." },
      { time: "40–48", title: "Pit stop", note: "The invisible team becomes the film’s precise climax." },
      { time: "48–60", title: "Beyond", note: "No winner reveal—only breath, trust and shared completion." },
    ],
  },
  nike: {
    slug: "nike", type: "60-second product campaign concept", title: "Nike", subtitle: "Before They React", declaration: "Movement becomes identity when a decision arrives half a step early.",
    meta: commonMeta("Concept / Art Direction / Campaign System / AIGC Workflow", "[使用工具]", "60 sec / 23 shots"),
    brief: [
      { label: "Audience", text: "16–28-year-old football players and visually fluent product audiences who recognize the pressure of tight-space play." },
      { label: "Cultural insight", text: "The dangerous attacker is not always the fastest; they make the defender choose the wrong direction first." },
      { label: "Brand challenge", text: "Move beyond generic sprint lines and make first-step responsiveness, stopping and directional separation visible." },
      { label: "Objective", text: "Build a 60-second film and adaptable campaign system around one memory hook: ‘Before they react, take the first step.’" },
      { label: "Deliverables", text: "60s master, 30/15/6s cutdowns, hero poster, social, story, outdoor, product and motion frames." },
    ],
    conceptZh: "运动不是被拍下来的动作，而是身体留下的视觉语言。", conceptEn: "Movement is not a pose. It is a visual language left by the body.",
    artDirection: [
      { title: "Pose / decision", text: "Shoulder, hip and support foot reveal the fake before acceleration releases it." },
      { title: "Camera / contact", text: "Low tracking and close impact frames keep shoe, turf and ball physically accountable." },
      { title: "Light / material", text: "Hard stadium edges, wet grass and narrow product highlights replace generic neon." },
      { title: "Type / crop", text: "Words compress into the available half-step, then expand after the direction change." },
    ],
    workflow: [
      { title: "Identity lock", text: "Freeze player, kit, dominant foot, opponent placement and stadium axis before generation." },
      { title: "Anatomy & contact", text: "Reject impossible limbs, foot–ball intersections and unsupported center-of-mass shifts." },
      { title: "Product truth", text: "Reserve hero frames for licensed product photography or approved 3D; AI previews never become final proof." },
      { title: "Series system", text: "Unify light, crop, product state and the ½-step typographic rule across every placement." },
    ],
    deliverables: ["Hero Poster", "Social Post", "Story", "Outdoor Billboard", "Digital Banner", "Motion Frame", "Product / Editorial"],
  },
  dimoo: {
    slug: "dimoo", type: "30-second AIGC concept film", title: "DIMOO", subtitle: "Fold the Night", declaration: "梦不会消失，它只是被好好收起来。",
    meta: commonMeta("Story / Art Direction / Storyboard / AIGC Workflow", "[使用工具]", "30 sec / 13 scripted shots"),
    premise: "黎明前，DIMOO 将整片夜空折成一个小小的蓝色方块，轻轻放进女孩的口袋。天亮以后，梦并没有消失，它只是以另一种方式被保存下来。",
    timeline: [
      { time: "00:00", title: "Hook", note: "The night corner lifts." }, { time: "00:04", title: "Decision", note: "A glance connects dawn to the sleeping girl." },
      { time: "00:08", title: "First climax", note: "The whole sky folds over the city." }, { time: "00:15", title: "Second fold", note: "Scale compresses into a rectangle." },
      { time: "00:20", title: "Emotional action", note: "The blue square enters the pocket." }, { time: "00:25", title: "Wake up", note: "05:59 becomes 06:00." },
      { time: "00:28", title: "Final message", note: "One corner reopens the dream." },
    ],
    shots: dimooShots,
    materials: [
      { name: "Celestial membrane", note: "Deep-blue, semi-matte, somewhere between thick paper and soft velvet." }, { name: "Stardust crease", note: "A few grains roll with gravity; never becomes a particle explosion." },
      { name: "Pocket fabric", note: "Compression, shadow and breath make the impossible object feel cared for." }, { name: "Toy surface", note: "A restrained, tactile character finish keeps scale believable." },
      { name: "Dawn gold", note: "Warm light already exists under the night; the fold only reveals it." },
    ],
    production: ["Concept", "Script", "Shot list", "Prompt system", "Character consistency", "Environment consistency", "Image generation", "Selection", "Storyboard", "Upscaling", "Edit & sound planning", "Final presentation"],
  },
};
