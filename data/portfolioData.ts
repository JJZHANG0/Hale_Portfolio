export const profile = {
  name: "HALE",
  fullName: "朱子颢",
  school: "上海励滕伯克曼学校",
  city: "上海市 SHANGHAI",
  email: "2895263823@qq.com",
  graduation: "2027",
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

export type StoryboardShot = { number: string; time: string; title: string; frame: string; camera: string; sound: string; note: string; image: string; alt: string };

const dimooShots: StoryboardShot[] = [
  { number: "01", time: "00:00–01.8", title: "The corner lifts", frame: "The night membrane peels away from the window frame and reveals the first edge of dawn.", camera: "Extreme close-up; slow push toward the fold.", sound: "First paper rustle; distant night wind.", note: "Establish the impossible material rule immediately.", image: "/images/dimoo/storyboard/shot-01.png", alt: "A starry night membrane curling away from a wooden window at dawn" },
  { number: "02", time: "00:01.8–03.4", title: "05:59", frame: "A bedside clock holds at 05:59 with the last stars reflected across its face.", camera: "Locked macro at clock height.", sound: "Electrical hum; first distant bird.", note: "Dawn is understood without explanatory text.", image: "/images/dimoo/storyboard/shot-02.png", alt: "Bedside digital clock reading 05:59 against a starry reflection" },
  { number: "03", time: "00:03.4–05.2", title: "The decision", frame: "DIMOO looks over the raised edge of the night and commits to keeping it safe.", camera: "Character close-up with shallow depth of field.", sound: "One restrained celesta note.", note: "The eye-line carries the decision.", image: "/images/dimoo/storyboard/shot-03.png", alt: "Close-up of DIMOO holding the edge of a deep-blue starry sheet" },
  { number: "04", time: "00:05.2–06.8", title: "Take hold", frame: "Small hands grip the velvet-like sky as starlight settles into the creases.", camera: "Contact macro; track with the hands.", sound: "Velvet friction and fine paper grain.", note: "Keep contact and hand placement physically clear.", image: "/images/dimoo/storyboard/shot-04.png", alt: "DIMOO hands gripping a textured star-covered blue fabric" },
  { number: "05", time: "00:06.8–09.2", title: "The first fold", frame: "The whole night stretches over the city while dawn opens beneath it.", camera: "Ultra-wide skyline reveal; slow pull-back.", sound: "Low air movement; soft bell at the moon.", note: "The city stays fixed while the sky behaves like cloth.", image: "/images/dimoo/storyboard/shot-05.png", alt: "A vast starry cloth suspended above a city at sunrise" },
  { number: "06", time: "00:09.2–11.2", title: "Night enters the room", frame: "The fold crosses the room and connects the sleeping girl to the city outside.", camera: "Top-down transition from exterior to interior.", sound: "Soft strings enter under the moving fabric.", note: "Reconnect spectacle to the person at the center of the story.", image: "/images/dimoo/storyboard/shot-06.png", alt: "Top-down view of a bedroom connected to the city by a flowing starry sheet" },
  { number: "07", time: "00:11.2–13.2", title: "Shelter", frame: "The celestial membrane arcs across the ceiling and settles above the sleeping girl.", camera: "Interior wide; gentle tilt toward the bed.", sound: "Room tone with a soft cloth sweep.", note: "Light stays warm beneath the deep-blue material.", image: "/images/dimoo/storyboard/shot-07.png", alt: "Sleeping girl beneath a sweeping starry canopy in a dark bedroom" },
  { number: "08", time: "00:13.2–15.2", title: "Pull toward dawn", frame: "DIMOO draws the remaining night through the window as the skyline turns gold.", camera: "Medium-wide profile at character scale.", sound: "Tensioned fabric and tiny footsteps.", note: "Preserve the window axis for spatial continuity.", image: "/images/dimoo/storyboard/shot-08.png", alt: "DIMOO pulling a starry sheet through a window at sunrise" },
  { number: "09", time: "00:15.2–17.2", title: "The second fold", frame: "The long sheet is folded into a controlled rectangle on the wooden floor.", camera: "Low three-quarter view; measured push-in.", sound: "Two soft crease clicks.", note: "The fold geometry should remain simple and repeatable.", image: "/images/dimoo/storyboard/shot-09.png", alt: "DIMOO carefully folding a starry blue sheet on a wooden floor" },
  { number: "10", time: "00:17.2–18.4", title: "Stardust crease", frame: "The camera pauses on the semi-matte fibers and sparse stars held inside each fold.", camera: "Texture macro with a narrow focus pull.", sound: "Music subtracts until only material remains.", note: "Texture makes the impossible object feel tactile.", image: "/images/dimoo/storyboard/shot-10.png", alt: "Macro view of deep-blue folded fabric scattered with tiny stars" },
  { number: "11", time: "00:18.4–20.2", title: "Keep the night", frame: "The final folds become a small square with a universe still glowing inside.", camera: "Centered hand-held object close-up.", sound: "One warm resolved chord.", note: "Compress cosmic scale into something that can be cared for.", image: "/images/dimoo/storyboard/shot-11.png", alt: "DIMOO holding a small folded square filled with a star field" },
  { number: "12", time: "00:20.2–22.2", title: "The walk", frame: "DIMOO carries the blue square from the window toward the sleeping girl.", camera: "Low follow shot at character scale.", sound: "Tiny footsteps and cloth movement.", note: "Performance remains careful rather than triumphant.", image: "/images/dimoo/storyboard/shot-12.png", alt: "DIMOO carrying a folded starry square beside a sleeping girl" },
  { number: "13", time: "00:22.2–24.2", title: "A quiet gift", frame: "DIMOO stands beside the bed, holding the preserved night close before placing it.", camera: "Quiet medium shot; hold for emotion.", sound: "One breath and near-field room tone.", note: "Let the gesture carry the emotional center.", image: "/images/dimoo/storyboard/shot-13.png", alt: "DIMOO holding a glowing blue square while a girl sleeps nearby" },
  { number: "14", time: "00:24.2–25.8", title: "06:00", frame: "Warm dawn fills the room as the girl wakes and notices DIMOO beside the clock.", camera: "Bedside medium shot with clock in the visual axis.", sound: "Birds clarify; warm chord returns.", note: "Transition without flash or spectacle.", image: "/images/dimoo/storyboard/shot-14.png", alt: "Girl waking beside DIMOO and a bedside clock reading 06:00" },
  { number: "15", time: "00:25.8–27.0", title: "Reopen", frame: "The girl lifts one corner of the square and releases a single star.", camera: "Hands-to-face close-up.", sound: "A delicate shimmer above quiet room tone.", note: "Only one corner opens; avoid a second visual climax.", image: "/images/dimoo/storyboard/shot-15.png", alt: "Girl opening a corner of a starry square as one glowing star rises" },
  { number: "16", time: "00:27.0–28.2", title: "Dream retained", frame: "The small star draws her gaze upward as the preserved night responds.", camera: "Intimate portrait with the object in foreground.", sound: "VO: ‘Dreams do not disappear.’", note: "Keep the expression curious and restrained.", image: "/images/dimoo/storyboard/shot-16.png", alt: "Girl holding the blue square and watching a glowing star float above it" },
  { number: "17", time: "00:28.2–29.2", title: "Safe until morning", frame: "The night returns as a soft blanket around the sleeping girl rather than an endless sky.", camera: "Dreamlike bedside wide shot.", sound: "VO: ‘They are simply kept safe.’", note: "Resolve on care, not scale.", image: "/images/dimoo/storyboard/shot-17.png", alt: "Sleeping girl wrapped in a glowing starry blanket beneath a curved night sky" },
  { number: "18", time: "00:29.2–30.0", title: "Final message", frame: "DIMOO and the folded square sit inside a deep-blue campaign end frame.", camera: "Locked graphic composition.", sound: "Final celesta note and silence.", note: "Academic concept frame; brand marks remain contextual references.", image: "/images/dimoo/storyboard/shot-18.png", alt: "Deep-blue DIMOO concept end card with a folded starry square and closing message" },
];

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
      { title: "Telemetry", text: "Turn data into tension: values appear only when a decision is being made.", image: "/images/f1/selected/research-telemetry.png", alt: "Race engineers monitoring timing, weather radar and track telemetry" },
      { title: "Tire & carbon", text: "Build tactility through contact, deformation, water and controlled specular light.", image: "/images/f1/selected/research-tire.png", alt: "Close-up of a racing slick tire and carbon bodywork on the Shanghai grid" },
      { title: "Track geometry", text: "Use arcs, braking points and lines as compositional pressure—not decoration.", image: "/images/f1/selected/research-track.png", alt: "Two Formula racing cars running side by side through Shanghai circuit geometry" },
      { title: "Radio & breath", text: "Let sound connect the single body in the cockpit to the team beyond the frame.", image: "/images/f1/selected/research-radio.png", alt: "Driver and race engineer communicating face to face in the garage" },
      { title: "Number systems", text: "Precision comes through repetition, scale and alignment, never random ‘tech’ overlays.", image: "/images/f1/selected/research-system.png", alt: "Dark pit wall scene with engineers surrounded by telemetry screens" },
    ],
    sequence: [
      { time: "00–10", title: "Silence", note: "Faceplate reflections, breath, hands, unseen preparation.", image: "/images/f1/selected/motion-01.png", alt: "Driver eye framed by a balaclava in the dark garage" },
      { time: "10–24", title: "Lights out", note: "A hard sound cut turns waiting into directional force.", image: "/images/f1/selected/motion-02.png", alt: "Rear grid view of two Formula racing cars launching side by side" },
      { time: "24–40", title: "Risk / Rain", note: "Control breaks; every corner becomes a choice.", image: "/images/f1/selected/motion-03.png", alt: "Wet onboard duel between two Formula racing cars at speed" },
      { time: "40–48", title: "Pit stop", note: "The invisible team becomes the film’s precise climax.", image: "/images/f1/selected/motion-04.png", alt: "Pit crew servicing a race car in heavy rain" },
      { time: "48–60", title: "Beyond", note: "No winner reveal—only breath, trust and shared completion.", image: "/images/f1/selected/motion-05.png", alt: "Single Formula racing car resting on an empty circuit at sunset" },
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
    meta: commonMeta("Story / Art Direction / Storyboard / AIGC Workflow", "[使用工具]", "30 sec / 18 selected frames"),
    premise: "黎明前，DIMOO 将整片夜空折成一个小小的蓝色方块，轻轻放进女孩的口袋。天亮以后，梦并没有消失，它只是以另一种方式被保存下来。",
    timeline: [
      { time: "00:00", title: "Hook", note: "The night corner lifts." }, { time: "00:04", title: "Decision", note: "A glance connects dawn to the sleeping girl." },
      { time: "00:08", title: "First climax", note: "The whole sky folds over the city." }, { time: "00:15", title: "Second fold", note: "Scale compresses into a rectangle." },
      { time: "00:20", title: "Emotional action", note: "The blue square enters the pocket." }, { time: "00:25", title: "Wake up", note: "05:59 becomes 06:00." },
      { time: "00:28", title: "Final message", note: "One corner reopens the dream." },
    ],
    shots: dimooShots,
    materials: [
      { name: "Celestial membrane", note: "Deep-blue, semi-matte, somewhere between thick paper and soft velvet.", image: "/images/dimoo/storyboard/shot-05.png", alt: "Vast deep-blue starry membrane suspended above the city" },
      { name: "Stardust crease", note: "A few grains roll with gravity; never becomes a particle explosion.", image: "/images/dimoo/storyboard/shot-13.png", alt: "Macro detail of sparse stars embedded in folded blue fabric" },
      { name: "Pocket fabric", note: "Compression, shadow and breath make the impossible object feel cared for.", image: "/images/dimoo/storyboard/shot-01.png", alt: "A small folded square of night pressed into a soft pajama pocket" },
      { name: "Toy surface", note: "A restrained, tactile character finish keeps scale believable.", image: "/images/dimoo/hero-character.png", alt: "DIMOO character with pearlescent hair, matte clothing and gold details" },
      { name: "Dawn gold", note: "Warm light already exists under the night; the fold only reveals it.", image: "/images/dimoo/storyboard/shot-08.png", alt: "DIMOO pulling the night membrane against a warm dawn skyline" },
    ],
    production: ["Concept", "Script", "Shot list", "Prompt system", "Character consistency", "Environment consistency", "Image generation", "Selection", "Storyboard", "Upscaling", "Edit & sound planning", "Final presentation"],
  },
};
