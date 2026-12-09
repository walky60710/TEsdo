import Reveal from "./Reveal";

const steps = [
  {
    label: "01 / Identify",
    body: "We go into communities, schools and districts to find the children who need us most.",
    foot: "Children missing meals, school or basic healthcare",
  },
  {
    label: "02 / Enrol",
    body: "Every child is registered at a centre near home, with a meal plan and a learning track built around them.",
    foot: "One record per child, from the first day",
  },
  {
    label: "03 / Deliver",
    body: "We show up every day, with teachers in the classroom, meals in the kitchen and health workers on the ground.",
    foot: "Every school day, without fail",
  },
  {
    label: "04 / Sustain",
    body: "We train local teachers and partner with communities, so the support keeps going after we leave.",
    foot: "Local teams carry the work on",
  },
];

export default function HowItWorks() {
  return (
    <section className="how" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <Reveal className="how-head">
          <p className="eyebrow">How it works</p>
          <h2 id="how-title" className="display">
            FOUR STEPS FOR
            <br />
            EVERY CHILD
          </h2>
        </Reveal>
        <div className="how-grid">
          {steps.map((s, i) => (
            <Reveal key={s.label} className="step" delay={i * 0.06}>
              <div>
                <p className="eyebrow">{s.label}</p>
                <p className="step-body">{s.body}</p>
              </div>
              <p className="step-foot">{s.foot}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
