(function () {
  const imageRoot = "https://cdn.poe2db.tw/image/";
  // Arte dos itens e das habilidades referenciada no PoE2DB.
  const images = new Map(Object.entries({
  "Bloodied Blade": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/DuelistBloodyChannelledDash.webp",
  "Rage I": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/RageSupportGem.webp",
  "Rapid Attacks I": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/FasterAttackSupportGem.webp",
  "Charged Slash": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/DuelistLightningAssault.webp",
  "Lightning Attunement": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/AddedLightningDamageSupportGem.webp",
  "Intimidate": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/DuelistInsultingCry.webp",
  "Tireless": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/TirelessSupportGem.webp",
  "Sword Slash": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/OneHandSwordDefaultSkill.webp",
  "Parry": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/DuelistParry.webp",
  "Herald of Ash": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/HeraldOfAshSkill.webp",
  "Defensive Stance": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/GuardonReadyStanceSupportGem.webp",
  "Ancestral Advantage": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/ConsumeParryEmpowerSupportGem.webp",
  "Cyclone": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/DuelistSwordCyclone.webp",
  "Burgeon I": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/ChannellingDamageSupportGem.webp",
  "Ancestral Call I": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/AncestralCallSupportGem.webp",
  "Close Combat I": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/CloseCombatSupportGem.webp",
  "Blade Conduit": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/DuelistShockedGroundSwordCall.webp",
  "Herald of Blood": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/HeraldOfBloodSkill.webp",
  "Echoing Strikes": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/DuelistEchoingStrikes.webp",
  "Gladiator's Prowess": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/DuelistDualWildReadyStanceGlory.webp",
  "Living Lightning": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/LivingLightningSupportGem.webp",
  "Attrition": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/AttritionSkill.webp",
  "Engage": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/DuelistEngage.webp",
  "Rageforged II": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/RageforgedSupportGem.webp",
  "Burgeon II": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/ChannellingDamageSupportGem.webp",
  "Momentum": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/MomentumSupportGem.webp",
  "Execute II": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/ExecuteSupportGem.webp",
  "Armour Demolisher II": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/IncreasedArmourBreakSupportGem.webp",
  "Eroding Sands": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/SandDisksBreakArmourSupportGem.webp",
  "Berserk": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DArt/SkillIcons/BeserkSkill.webp",
  "Vitality II": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/VitalitySupportGem.webp",
  "Medved's Felling": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/Lineage/MedvedsFelling.webp",
  "Uruk's Smelting": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/Lineage/LineageArmourBreak.webp",
  "Rage II": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/RageSupportGem.webp",
  "Ancestral Call II": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/AncestralCallSupportGem.webp",
  "Cannibalism I": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/CannibalismSupportGem.webp",
  "Sevira's Devotion": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/Lineage/SevirasDevotion.webp",
  "Life Leech III": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/LifeLeechSupportGem.webp",
  "Impaling Blade I": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/FowardSwordSupportGem.webp",
  "Wind Blades": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/WindBladesOnHitSupportGem.webp",
  "Mobility": "https://cdn.mobalytics.gg/assets/poe-2/images/game/Art/2DItems/Gems/New/NewSupport/MobilitySupportGem.webp",
  "Lightning Arrow": "Art/2DItems/Gems/New/LightningArrowSkillGem.webp",
  "Innervate": "Art/2DItems/Gems/New/NewSupport/InnervateSupportGem.webp",
  "Lightning Rod": "Art/2DItems/Gems/New/RangerLightningRodRainSkillGem.webp",
  "Herald of Thunder": "Art/2DItems/Gems/New/HeraldofThunderSkillGem.webp",
  "Electrocuting Arrow": "Art/2DItems/Gems/New/ElectrocutingRodSkillGem.webp",
  "Ice Shot": "Art/2DItems/Gems/New/IceShotSkillGem.webp",
  "Snipe": "Art/2DItems/Gems/New/RangerSnipeSkillGem.webp",
  "Window of Opportunity I": "Art/2DItems/Gems/New/NewSupport/WindowOfOpportunitySupportGem.webp",
  "Barrage": "Art/2DItems/Gems/New/RangerBarrageSkillGem.webp",
  "Freezing Salvo": "Art/2DItems/Gems/New/RangerFreezingSalvoSkillGem.webp",
  "Freeze": "Art/2DItems/Gems/New/NewSupport/HypothermiaSupportGem.webp",
  "Ice-Tipped Arrows": "Art/2DItems/Gems/New/RangerShearingBoltsSkillGem.webp",
  "Combat Frenzy": "Art/2DItems/Gems/New/RangerCombatFrenzySkillGem.webp",
  "Lunar Bombardment": "Art/2DItems/Gems/New/NewSupport/EmpoweredMoonbeamsSupportGem.webp",
  "Charged Mark": "Art/2DItems/Gems/New/NewSupport/ChargedMarkSupportGem.webp",
  "Rapid Casting II": "Art/2DItems/Gems/New/NewSupport/FasterCastSupportGem.webp",
  "Short Fuse I": "Art/2DItems/Gems/New/NewSupport/ExpediteSupportGem.webp",
  "Charge Profusion I": "Art/2DItems/Gems/New/NewSupport/MultipleChargesSupportGem.webp",
  "Tornado Shot": "Art/2DItems/Gems/New/TornadoShotSkillGem.webp",
  "Overabundance II": "Art/2DItems/Gems/New/NewSupport/IncreaseLimitSupportGem.webp",
  "Window of Opportunity II": "Art/2DItems/Gems/New/NewSupport/WindowOfOpportunitySupportGem.webp",
  "Mark of Siphoning II": "Art/2DItems/Gems/New/NewSupport/MarkedForDrainSupportGem.webp",
  "Perpetual Charge": "Art/2DItems/Gems/New/NewSupport/PerpetualChargeSupportGem.webp",
  "Charge Profusion II": "Art/2DItems/Gems/New/NewSupport/MultipleChargesSupportGem.webp",
  "Deliberation": "Art/2DItems/Gems/New/NewSupport/CessationSupportGem.webp",
  "Mirage Deadeye": "Art/2DItems/Gems/New/LingeringMirageSkillGem.webp",
  "Durability": "art/2dart/skillicons/support/4k/durabilitysupport.webp",
  "Mirage Archer": "art/2dart/skillicons/4k/lingeringmirageskill.webp",
  "Projected Mirage": "art/2dart/skillicons/4k/lingeringmirageskill.webp",
  "Abundant Remnants II": "Art/2DItems/Gems/New/NewSupport/AdditionalRemnantSupportGem.webp",
  "Brutality I": "Art/2DItems/Gems/New/NewSupport/BrutalitySupportGem.webp",
  "Brutality II": "Art/2DItems/Gems/New/NewSupport/BrutalitySupportGem.webp",
  "Chain II": "Art/2DItems/Gems/New/NewSupport/ChainSupportGem.webp",
  "Chain III": "Art/2DItems/Gems/New/NewSupport/ChainSupportGem.webp",
  "Chaos Attunement": "Art/2DItems/Gems/New/NewSupport/AddedChaosDamageSupportGem.webp",
  "Close Combat II": "Art/2DItems/Gems/New/NewSupport/CloseCombatSupportGem.webp",
  "Cluster Trap": "Art/2DItems/Gems/New/ShadowClusterTrapSkillGem.webp",
  "Cold Attunement": "Art/2DItems/Gems/New/NewSupport/AddedColdDamageSupportGem.webp",
  "Conceal": "Art/2DItems/Gems/New/NewSupport/GainDarknessStealthSupportGem.webp",
  "Concentrated Area": "Art/2DItems/Gems/New/NewSupport/ConcentratedEffectSupportGem.webp",
  "Concussive Trap": "Art/2DItems/Gems/New/ShadowConcussiveTrapSkillGem.webp",
  "Contingency Plan": "Art/2DItems/Gems/New/ShadowContingencyPlanSkillGem.webp",
  "Cooldown Recovery I": "Art/2DItems/Gems/New/NewSupport/CooldownReductionSupportGem.webp",
  "Cooldown Recovery II": "Art/2DItems/Gems/New/NewSupport/CooldownReductionSupportGem.webp",
  "Dart Traps": "art/2dart/skillicons/4k/inflitratorreleasedartsskill.webp",
  "Deep Freeze": "Art/2DItems/Gems/New/NewSupport/DeepFreezeSupportGem.webp",
  "Despair": "Art/2DItems/Gems/New/WitchDespairSkillGem.webp",
  "Efficiency I": "Art/2DItems/Gems/New/NewSupport/InspirationSupportGem.webp",
  "Efficiency II": "Art/2DItems/Gems/New/NewSupport/InspirationSupportGem.webp",
  "Elemental Armament I": "Art/2DItems/Gems/New/NewSupport/WeaponElementalDamageSupportGem.webp",
  "Elemental Armament II": "Art/2DItems/Gems/New/NewSupport/WeaponElementalDamageSupportGem.webp",
  "Elemental Focus": "Art/2DItems/Gems/New/NewSupport/ElementalFocusSupportGem.webp",
  "Elemental Weakness": "Art/2DItems/Gems/New/ElementalWeaknessSkillGem.webp",
  "Eternal Mark": "Art/2DItems/Gems/New/NewSupport/UndeterredSupportGem.webp",
  "Ethereal Knives": "Art/2DItems/Gems/New/ShadowEtherealKnivesSkillGem.webp",
  "Excision": "Art/2DItems/Gems/New/NewSupport/ExcisionSupportGem.webp",
  "Fire Trap": "Art/2DItems/Gems/New/ShadowFireTrapSkillGem.webp",
  "Fork": "Art/2DItems/Gems/New/NewSupport/ForkSupportGem.webp",
  "Freezing Mark": "Art/2DItems/Gems/New/FreezingMarkSkillGem.webp",
  "Freezing Trap": "Art/2DItems/Gems/New/ShadowFreezingTrapSkillGem.webp",
  "Frost Bomb": "Art/2DItems/Gems/New/FrostBombSkillGem.webp",
  "Ghost Dance": "Art/2DItems/Gems/New/GhostDanceSkillGem.webp",
  "Harmonic Remnants II": "Art/2DItems/Gems/New/NewSupport/RushedRemnantsSupportGem.webp",
  "Heft": "Art/2DItems/Gems/New/NewSupport/AddedHeftSupportGem.webp",
  "Heightened Curse": "Art/2DItems/Gems/New/NewSupport/CurseEffectSupportGem.webp",
  "Herald of Ice": "Art/2DItems/Gems/New/HeraldofIceSkillGem.webp",
  "Ice Bite I": "Art/2DItems/Gems/New/NewSupport/IceBiteSupportGem.webp",
  "Ice Bite II": "Art/2DItems/Gems/New/NewSupport/IceBiteSupportGem.webp",
  "Ignite II": "Art/2DItems/Gems/New/NewSupport/IgnitionSupportGem.webp",
  "Knockback": "Art/2DItems/Gems/New/NewSupport/KnockbackSupportGem.webp",
  "Living Lightning II": "Art/2DItems/Gems/New/NewSupport/LivingLightningSupportGem.webp",
  "Longshot II": "Art/2DItems/Gems/New/NewSupport/FarCombatSupportGem.webp",
  "Magnified Area I": "Art/2DItems/Gems/New/NewSupport/IncreasedAreaOfEffectSupportGem.webp",
  "Magnified Area II": "Art/2DItems/Gems/New/NewSupport/IncreasedAreaOfEffectSupportGem.webp",
  "Multishot II": "Art/2DItems/Gems/New/NewSupport/MultipleProjectilesSupportGem.webp",
  "Null Trap": "Art/2DItems/Gems/New/ShadowNullTrapSkillGem.webp",
  "Potent Exposure": "Art/2DItems/Gems/New/NewSupport/StripAwaySupportGem.webp",
  "Prolonged Duration I": "Art/2DItems/Gems/New/NewSupport/MoreDurationSupportGem.webp",
  "Prolonged Duration II": "Art/2DItems/Gems/New/NewSupport/MoreDurationSupportGem.webp",
  "Rage III": "Art/2DItems/Gems/New/NewSupport/RageSupportGem.webp",
  "Rapid Attacks II": "Art/2DItems/Gems/New/NewSupport/FasterAttackSupportGem.webp",
  "Rearm I": "Art/2DItems/Gems/New/NewSupport/RearmSupportGem.webp",
  "Rearm II": "Art/2DItems/Gems/New/NewSupport/RearmSupportGem.webp",
  "Ricochet II": "Art/2DItems/Gems/New/NewSupport/TerrainChainSupportGem.webp",
  "Scrap Collector": "Art/2DItems/Gems/New/ShadowPartsScavengerSkillGem.webp",
  "Shrapnel Trap": "Art/2DItems/Gems/New/ShadowShrapnelTrapSkillGem.webp",
  "Shroud": "Art/2DItems/Gems/New/ShadowSmokeBombSkillGem.webp",
  "Thunderstorm": "Art/2DItems/Gems/New/LightningStormSkillGem.webp",
  "Viper Strike": "Art/2DItems/Gems/New/ShadowVirulentStrikeSkillGem.webp",
  "Wildfire": "Art/2DItems/Gems/New/NewSupport/IgniteProliferationSupportGem.webp",
  "Wind Dancer": "Art/2DItems/Gems/New/WindDancerSkillGem.webp"
}));

  const details = window.POE2_GEM_INFO ?? {};

  // O tipo da gema vem do ícone (suportes ficam em .../NewSupport/...SupportGem).
  // Sem ícone conhecido, vale o que quem chamou indicou.
  window.renderPoe2GemLabel = function (name, isSupportHint = false) {
    const key = name.split(" (")[0];
    const image = images.get(key);
    const isSupport = image ? /support/i.test(image) : isSupportHint;
    const label = escapeHtml(name);
    const size = isSupport ? 25 : 36;
    const icon = image ? `<img src="${escapeHtml(image.startsWith("https://") ? image : imageRoot + image)}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async">` : "";
    if (!Object.hasOwn(details, key)) return image ? `<span class="gem-label">${icon}<span>${label}</span></span>` : label;
    return `<button type="button" class="gem-label gem-info-trigger" data-gem="${escapeHtml(key)}" data-gem-type="${isSupport ? "Suporte" : "Habilidade"}">
      ${icon}<span>${label}</span>
    </button>`;
  };

  const tooltip = document.createElement("div");
  tooltip.className = "gem-info-tooltip";
  tooltip.id = "poe2-gem-tooltip";
  tooltip.setAttribute("role", "tooltip");
  tooltip.hidden = true;
  document.body.append(tooltip);
  let active;

  function hide() {
    active?.removeAttribute("aria-describedby");
    active = null;
    tooltip.hidden = true;
  }

  function show(button) {
    if (active === button) return;
    hide();
    const name = button.dataset.gem;
    const [description, properties] = details[name];
    tooltip.innerHTML = `
      <small>${escapeHtml(button.dataset.gemType)}</small>
      <strong>${escapeHtml(name)}</strong>
      <p>${escapeHtml(description)}</p>
      ${properties ? `<div class="gem-info-properties">${escapeHtml(properties)}</div>` : ""}
    `;
    tooltip.hidden = false;
    const bounds = button.getBoundingClientRect();
    const margin = 8;
    const above = bounds.top - tooltip.offsetHeight - margin;
    tooltip.style.left = `${Math.max(margin, Math.min(bounds.left, innerWidth - tooltip.offsetWidth - margin))}px`;
    tooltip.style.top = `${Math.max(margin, Math.min(above >= margin ? above : bounds.bottom + margin, innerHeight - tooltip.offsetHeight - margin))}px`;
    active = button;
    button.setAttribute("aria-describedby", tooltip.id);
  }

  const getButton = (event) => event.target.closest?.(".gem-info-trigger");
  document.addEventListener("pointerover", event => {
    const button = getButton(event);
    if (button && event.pointerType !== "touch") show(button);
  });
  document.addEventListener("pointerout", event => {
    if (event.pointerType !== "touch" && active && active === getButton(event) && !active.contains(event.relatedTarget)) hide();
  });
  document.addEventListener("focusin", event => {
    const button = getButton(event);
    if (button?.matches(":focus-visible")) show(button);
  });
  document.addEventListener("focusout", event => {
    if (active === getButton(event)) hide();
  });
  document.addEventListener("click", event => {
    const button = getButton(event);
    if (button) show(button);
    else hide();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") hide();
  });
  window.addEventListener("scroll", hide, true);
  window.addEventListener("resize", hide);
})();
