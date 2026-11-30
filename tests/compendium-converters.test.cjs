const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
let initialize;
const context = {
	Babele: {},
	Hooks: { once: (name, callback) => {
		assert.equal(name, "babele.init");
		initialize = callback;
	} },
	foundry: { utils: {
		deepClone: structuredClone,
		mergeObject(target, source) {
			for (const [key, value] of Object.entries(source)) {
				if (value && typeof value === "object" && !Array.isArray(value)) {
					target[key] = this.mergeObject(target[key] ?? {}, value);
				} else {
					target[key] = value;
				}
			}
			return target;
		}
	} }
};

vm.runInNewContext(fs.readFileSync(path.join(root, "babele-register.js"), "utf8"), context);
let registration;
let converters;
initialize({
	register: value => { registration = value; },
	registerConverters: value => { converters = value; }
});

test("registers the converters referenced by the imported compendiums", () => {
	assert.equal(registration.module, "dnd5eja");
	assert.equal(registration.dir, "compendium");
	assert.equal(registration.lang, "ja");

	const filenames = [
		"dnd5e.actors24.json", "dnd5e.classes24.json", "dnd5e.content24.json",
		"dnd5e.equipment24.json", "dnd5e.feats24.json", "dnd5e.monsterfeatures24.json",
		"dnd5e.monsters.json", "dnd5e.origins24.json", "dnd5e.races.json",
		"dnd5e.spells24.json", "dnd5e.tables24.json"
	];
	const builtIn = new Set(["document", "name"]);
	const found = new Set();
	const visit = value => {
		if (!value || typeof value !== "object") return;
		for (const [key, entry] of Object.entries(value)) {
			if (key === "converter") found.add(entry);
			visit(entry);
		}
	};
	for (const filename of filenames) {
		const pack = JSON.parse(fs.readFileSync(path.join(root, "compendium", filename), "utf8"));
		visit(pack.mapping);
	}
	for (const name of found) {
		assert.ok(builtIn.has(name) || typeof converters[name] === "function", `Missing converter: ${name}`);
	}
	for (const name of ["activities", "mergeEffects", "advancementById"]) {
		assert.ok(found.has(name), `Converter is not used by an imported compendium: ${name}`);
	}
});

test("translates activities by ID without erasing blank or unmatched names", () => {
	const source = {
		attack: { name: "Attack", type: "attack" },
		save: { name: "Save" },
		other: { name: "Other" }
	};
	const result = converters.activities(source, {
		attack: { name: "Translated attack" },
		save: { name: "" },
		missing: { name: "Unused" }
	});

	assert.equal(result.attack.name, "Translated attack");
	assert.equal(result.attack.type, "attack");
	assert.equal(result.save.name, "Save");
	assert.equal(result.other.name, "Other");
	assert.equal(source.attack.name, "Attack");
	assert.equal(converters.activities(source, undefined), source);
});

test("translates 6.1 spell activities using their current IDs", () => {
	const spells = JSON.parse(fs.readFileSync(path.join(root, "compendium", "dnd5e.spells24.json"), "utf8"));
	const incendiary = converters.activities({
		"02yWXZgKERadTPLk": { name: "Create Cloud" },
		"I5GkCeT1FppQvZfa": { name: "Per Turn Save" }
	}, spells.entries.phbsplIncendiary.activities);
	const stinking = converters.activities({
		"UNmK4NzLyiQsdD1S": { name: "Create Cloud" },
		"pyaS54TcG7kx15V2": { name: "Start of Turn Save" }
	}, spells.entries.phbsplStinkingCl.activities);
	const wall = converters.activities({
		"Qu6qpp1MJvc3BeIJ": { name: "Damage" }
	}, spells.entries.phbsplWallofFire.activities);

	assert.equal(incendiary["02yWXZgKERadTPLk"].name, "クリエイト・クラウド");
	assert.equal(incendiary["I5GkCeT1FppQvZfa"].name, "1ターンごとのセーブ");
	assert.equal(stinking["UNmK4NzLyiQsdD1S"].name, "クリエイト・クラウド");
	assert.equal(stinking["pyaS54TcG7kx15V2"].name, "ターン開始時セーヴ");
	assert.equal(wall["Qu6qpp1MJvc3BeIJ"].name, "ダメージ");
});

test("merges effect translations by ID or original name while retaining blank fields", () => {
	const source = [
		{ _id: "effect1", name: "First", description: "Original", changes: [{ key: "value" }] },
		{ _id: "effect2", name: "Second", description: "Keep" },
		{ _id: "effect3", name: "Third", description: "Unchanged" }
	];
	const result = converters.mergeEffects(source, {
		effect1: { name: "Translated", description: "" },
		Second: { name: "Translated second", description: "New description" }
	});

	assert.equal(result[0].name, "Translated");
	assert.equal(result[0].description, "Original");
	assert.deepEqual(result[0].changes, source[0].changes);
	assert.equal(result[1].name, "Translated second");
	assert.equal(result[1].description, "New description");
	assert.equal(result[2], source[2]);
	assert.equal(source[0].name, "First");
	assert.equal(converters.mergeEffects(source, undefined), source);
});

test("merges advancements by ID without clearing untranslated fields", () => {
	const source = [
		{ _id: "adv1", title: "Original", hint: "Keep", configuration: { count: 1, mode: "existing" } },
		{ id: "adv2", title: "Second" }
	];
	const result = converters.advancementById(source, {
		adv1: { title: "Translated", hint: "", configuration: { count: 2 } },
		adv2: { title: "Another translation" }
	});

	assert.equal(result[0].title, "Translated");
	assert.equal(result[0].hint, "Keep");
	assert.deepEqual(result[0].configuration, { count: 2, mode: "existing" });
	assert.equal(result[1].title, "Another translation");
	assert.equal(source[0].title, "Original");
	assert.equal(source[0].configuration.count, 1);
	assert.equal(converters.advancementById(source, undefined), source);
});

test("translates dnd5e 6.1 keyed advancements without applying legacy placeholders", () => {
	const source = {
		adv1: { _id: "adv1", name: "Rage Damage", hint: "Keep", configuration: { count: 1 } },
		adv2: { name: "Weapon Mastery" },
		adv3: { _id: "adv3", name: "Unchanged", hint: "Current hint" },
		adv4: { _id: "adv4", name: "Keep name", hint: "Original hint" }
	};
	const result = converters.advancementById(source, {
		adv1: { name: "激怒時ダメージ", hint: "", configuration: { count: 2 } },
		adv2: { name: "武器熟練" },
		adv3: { title: "Outdated 6.0 name", hint: "Outdated hint" },
		adv4: { name: "", hint: "新しい説明" }
	});

	assert.equal(result.adv1.name, "激怒時ダメージ");
	assert.equal(result.adv1.hint, "Keep");
	assert.equal(result.adv1.configuration.count, 2);
	assert.equal(Object.hasOwn(result.adv1, "title"), false);
	assert.equal(result.adv2.name, "武器熟練");
	assert.equal(result.adv3.name, "Unchanged");
	assert.equal(result.adv3.hint, "Current hint");
	assert.equal(Object.hasOwn(result.adv3, "title"), false);
	assert.equal(result.adv4.name, "Keep name");
	assert.equal(result.adv4.hint, "新しい説明");
	assert.equal(source.adv1.name, "Rage Damage");
	assert.equal(source.adv1.configuration.count, 1);
});
