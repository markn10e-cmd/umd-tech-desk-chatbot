"use strict";

const conversation = document.querySelector("#conversation");
const interaction = document.querySelector("#interaction");
const reset = document.querySelector("#reset");
const topicGrid = document.querySelector("#topics");
const greeting = "Hi! What tech problem can I help you with today?";
const problemExample = "For example, I sent a print job at McKeldin, but nothing came out.";
const icons = { print: "▤", wifi: "◔", user: "♙", shield: "◈", book: "▣", more: "···" };
const state = { topic: null, description: "", detail: "", fix: null };

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function button(label, className, onClick) {
  const control = node("button", label, className);
  control.type = "button";
  control.addEventListener("click", onClick);
  return control;
}

function link({ label, url }, className) {
  const anchor = node("a", label, className);
  anchor.href = url;
  if (url.startsWith("https:")) {
    anchor.target = "_blank";
    anchor.rel = "noopener";
  }
  return anchor;
}

function focusContent(element) {
  element.tabIndex = -1;
  element.focus();
}

function say(message, speaker = "bot", label = "") {
  const bubble = node("div", "", "message " + speaker);
  if (label) bubble.append(node("small", label));
  bubble.append(node("p", message));
  conversation.append(bubble);
  return bubble;
}

function textForm({ label, placeholder, submit, handler }) {
  const form = node("form");
  const fieldLabel = node("label", label, "form-title");
  fieldLabel.htmlFor = "problem-input";
  const field = node("textarea");
  field.id = "problem-input";
  field.placeholder = placeholder;
  field.maxLength = 1000;
  field.required = true;
  field.setAttribute("aria-describedby", "privacy form-error");
  const error = node("p", "", "error");
  error.id = "form-error";
  error.setAttribute("role", "status");
  const send = node("button", submit, "primary");
  send.type = "submit";
  const actions = node("div", "", "form-actions");
  actions.append(error, send);
  form.append(fieldLabel, field, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = field.value.trim();
    if (!value) {
      error.textContent = "Enter a brief description to continue.";
      field.focus();
      return;
    }
    handler(value);
  });
  field.addEventListener("input", () => { error.textContent = ""; });
  return form;
}

function chooseTopic(topic, description = "") {
  state.topic = topic;
  state.description = description;
  state.detail = "";
  state.fix = null;
  conversation.replaceChildren();
  say(greeting);
  say(description || topics[topic].label, "user", "You");
  reset.hidden = false;
  for (const item of topicGrid.children) {
    item.setAttribute("aria-pressed", String(item.dataset.topic === topic));
  }
  showQuestion(topic);
}

function showQuestion(topic) {
  const question = say(topics[topic].question, "bot", "Issue summary · " + topics[topic].label);
  const choices = node("div", "", "choices");
  if (topic === "other") {
    for (const [id, info] of Object.entries(topics)) {
      if (id !== "other") choices.append(button(info.label, "choice", () => chooseTopic(id, state.description)));
    }
    choices.append(button("Something else", "choice", showMiscPrompt));
  } else {
    for (const [id, label] of topics[topic].choices) {
      choices.append(button(label, "choice", () => showFix(id, label)));
    }
    choices.append(button("Something else", "choice", () => {
      const form = interaction.querySelector("form");
      form.querySelector("textarea").focus();
    }));
  }
  const form = textForm({
    label: "Or type your answer",
    placeholder: topic === "printing" ? "For example, the second-floor printer at McKeldin. I sent the document, but nothing came out." : "Tell me what happened.",
    submit: "Send answer",
    handler: handleDetail
  });
  interaction.replaceChildren(choices, form);
  form.style.marginTop = "1rem";
  focusContent(question);
}

function showMiscPrompt() {
  const prompt = say("Tell me what happened, or continue to the Service Desk for more help.");
  const form = textForm({
    label: "Add a detail",
    placeholder: "Include the device or campus service and what went wrong.",
    submit: "Send answer",
    handler: handleDetail
  });
  const desk = button("Continue to the Service Desk", "secondary", showHandoff);
  interaction.replaceChildren(form, desk);
  desk.style.marginTop = ".7rem";
  focusContent(prompt);
}

function handleDetail(detail) {
  if (state.topic === "other") {
    const topic = classify(detail);
    if (topic !== "other") {
      chooseTopic(topic, [state.description, detail].filter(Boolean).join("\n"));
      return;
    }
  } else {
    const fix = matchDetail(state.topic, detail, state.description);
    if (fix) {
      showFix(fix, detail);
      return;
    }
  }
  state.detail = detail;
  say(detail, "user", "You");
  const reply = say("The guides don’t cover that exact situation. The Service Desk can take a closer look.");
  interaction.replaceChildren(
    button("Continue to the Service Desk", "primary", showHandoff),
    button("Choose another topic", "secondary", () => chooseTopic("other", state.description))
  );
  focusContent(reply);
}

function showFix(id, detail) {
  state.detail = detail;
  state.fix = id;
  const fix = fixes[id];
  say(detail, "user", "You");
  const card = node("section", "", "result");
  card.append(node("h3", fix.title));
  const steps = node("ol");
  for (const step of fix.steps) steps.append(node("li", step));
  card.append(steps);
  if (fix.action) card.append(link(fix.action, "primary"));
  const references = node("div", "", "references");
  for (const source of fix.sources) references.append(link(source));
  card.append(references);
  conversation.append(card);
  say("Did this fix the problem?");
  const choices = node("div", "", "choices");
  choices.append(
    button("Yes, it’s fixed", "primary", () => {
      say("Yes, it’s fixed", "user", "You");
      focusContent(say("Glad it’s fixed. This chat is complete."));
      interaction.replaceChildren(button("Start a new chat", "secondary", () => start(true)));
    }),
    button("No, I still need help", "secondary", () => {
      say("No, I still need help", "user", "You");
      showHandoff();
    })
  );
  interaction.replaceChildren(choices);
  focusContent(card);
}

function showHandoff() {
  const card = node("section", "", "result handoff");
  card.append(
    node("h3", "Continue with the UMD IT Service Desk"),
    node("p", "Review and copy this summary. Paste it into a support request or use it when you call.")
  );
  const label = node("label", "Support summary", "form-title");
  label.htmlFor = "handoff-summary";
  label.style.marginTop = ".75rem";
  const field = node("textarea");
  field.id = "handoff-summary";
  field.value = [
    "Topic: " + topics[state.topic].label,
    state.description && "Problem: " + state.description,
    state.detail && "Details: " + state.detail,
    state.fix && "Suggested fix: " + fixes[state.fix].title + " (issue unresolved)"
  ].filter(Boolean).join("\n");
  const actions = node("div", "", "form-actions");
  const status = node("p", "", "copy-status");
  status.setAttribute("role", "status");
  actions.append(
    button("Copy summary", "secondary", async () => {
      try {
        await navigator.clipboard.writeText(field.value);
        status.textContent = "Summary copied.";
      } catch {
        field.focus();
        field.select();
        status.textContent = "Summary selected. Use your device’s Copy command.";
      }
    }),
    link({ label: "Open support portal", url: guides.contact.url }, "primary"),
    link({ label: "Call 301-405-1500", url: "tel:+13014051500" }, "secondary")
  );
  card.append(label, field, actions, status);
  conversation.append(card);
  interaction.replaceChildren();
  focusContent(card);
}

function start(focus) {
  Object.assign(state, { topic: null, description: "", detail: "", fix: null });
  conversation.replaceChildren();
  say(greeting);
  reset.hidden = true;
  for (const entry of topicGrid.children) entry.setAttribute("aria-pressed", "false");
  const form = textForm({
    label: "Describe your issue",
    placeholder: problemExample,
    submit: "Create Summary",
    handler: (description) => chooseTopic(classify(description), description)
  });
  interaction.replaceChildren(form);
  if (focus) form.querySelector("textarea").focus();
}

for (const [topic, info] of Object.entries(topics)) {
  const shortcut = button("", "topic", () => chooseTopic(topic));
  shortcut.dataset.topic = topic;
  shortcut.setAttribute("aria-pressed", "false");
  const icon = node("span", icons[info.icon], "topic-icon");
  icon.setAttribute("aria-hidden", "true");
  shortcut.append(icon, node("span", info.label));
  topicGrid.append(shortcut);
}

for (const source of Object.values(guides)) {
  const item = node("li");
  item.append(link(source));
  document.querySelector("#source-list").append(item);
}
reset.addEventListener("click", () => start(true));
start(false);
