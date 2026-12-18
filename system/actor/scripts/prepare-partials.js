import { prepareEdgePowers } from '../htr/scripts/prepare-data.js'
import { prepareDisciplinePowers } from '../vtm/scripts/prepare-data.js'
import { prepareGiftPowers } from '../wta/scripts/prepare-data.js'

export const prepareStatsContext = async function (context, actor) {
  const actorData = actor.system

  // Tab data
  context.tab = context.tabs.stats

  // Part-specific data
  context.sortedAttributes = actorData.sortedAttributes
  context.sortedSkills = actorData.sortedSkills
  context.customRolls = actorData.customRolls
  context.conditions = actorData.conditions

  return context
}

export const prepareExperienceContext = async function (context, actor) {
  const actorData = actor.system

  // Tab data
  context.tab = context.tabs.experience

  // Part-specific data
  const dateFormat = new Intl.DateTimeFormat(game.i18n.lang)
  // Sort display copies so rendering never changes the actor's stored history.
  context.experiences = (actorData.experiences ?? [])
    .map((experience) => {
      const raw = experience?.timestamp
      const timestamp = typeof raw === 'string' && /^\d+$/.test(raw) ? Number(raw) : raw
      const dated =
        Number.isInteger(timestamp) &&
        timestamp > 0 &&
        Number.isFinite(new Date(timestamp).getTime())

      return {
        ...experience,
        sortTimestamp: dated ? timestamp : 0,
        date: dated ? dateFormat.format(timestamp) : '—'
      }
    })
    .sort((a, b) => b.sortTimestamp - a.sortTimestamp)
  context.exp = actorData.exp
  context.derivedXP = actorData.derivedXP

  return context
}

export const prepareFeaturesContext = async function (context, actor) {
  const actorData = actor.system
  const actorHeaders = actorData.headers

  // Tab data
  context.tab = context.tabs.features

  // Part-specific data
  context.concept = actorHeaders.concept
  context.chronicle = actorHeaders.chronicle
  context.ambition = actorHeaders.ambition
  context.desire = actorHeaders.desire
  context.features = actorData.features
  context.tenets = actorHeaders.tenets
  context.enrichedTenets = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorHeaders.tenets
  )
  context.touchstones = actorHeaders.touchstones
  context.enrichedTouchstones = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorHeaders.touchstones
  )
  context.showAmbitionDesire = actorData.gamesystem !== 'werewolf' && actor.type !== 'group'

  if (actorData.gamesystem === 'werewolf') {
    const tribe = context.tribe

    context.favor = tribe?.system?.patronSpirit?.favor || ''
    context.enrichedFavor = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      context.favor
    )
    context.ban = tribe?.system?.patronSpirit?.ban || ''
    context.enrichedBan = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      context.ban
    )
  }

  return context
}

export const prepareEquipmentContext = async function (context, actor) {
  const actorData = actor.system

  // Tab data
  context.tab = context.tabs.equipment

  // Part-specific data
  context.equipment = actorData.equipment
  context.enrichedEquipment = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorData.equipment
  )
  context.equipmentItems = actorData.equipmentItems

  return context
}

export const prepareBiographyContext = async function (context, actor) {
  const actorData = actor.system

  // Tab data
  context.tab = context.tabs.biography

  // Part-specific data
  context.bio = actorData.bio
  context.biography = actorData.biography
  context.enrichedBiography = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorData.biography
  )
  context.appearance = actorData.appearance
  context.enrichedAppearance = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorData.appearance
  )

  return context
}

export const prepareNotepadContext = async function (context, actor) {
  const actorData = actor.system

  // Tab data
  context.tab = context.tabs.notepad

  // Part-specific data
  context.notes = actorData.notes
  context.enrichedNotes = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorData.notes
  )
  context.privatenotes = actorData.privatenotes
  context.enrichedPrivateNotes = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorData.privatenotes
  )

  return context
}

export const prepareSettingsContext = async function (context, actor) {
  const actorData = actor.system
  const actorsWithPowers = ['vampire', 'hunter', 'werewolf']

  // Tab data
  context.tab = context.tabs.settings

  if (
    context.baseActorType === 'spc' &&
    actorsWithPowers.indexOf(context.currentActorType) === -1
  ) {
    context.showOptionalPowers = true

    context.enableDisciplines = actorData.settings.enableDisciplines
    context.enableEdges = actorData.settings.enableEdges
    context.enableGifts = actorData.settings.enableGifts
  }

  return context
}

export const prepareLimitedContext = async function (context, actor) {
  const actorData = actor.system
  const actorHeaders = actorData.headers

  // Part-specific data
  context.enrichedNotes = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorData.notes
  )
  context.enrichedAppearance = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorData.appearance
  )
  context.enrichedTenets = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorHeaders.tenets
  )
  context.enrichedTouchstones = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorHeaders.touchstones
  )
  context.enrichedBiography = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorData.biography
  )

  return context
}

export const prepareSpcStatsContext = async function (context, actor) {
  const actorData = actor.system

  // Tab data
  context.tab = context.tabs.stats

  // Part-specific data
  context.standardPools = actorData.standarddicepools
  context.exceptionalPools = actorData.exceptionaldicepools

  if (actorData.settings.genericNotesEnabled) {
    context.genericNotes = actorData.genericNotes
    context.enrichedGenericNotes =
      await foundry.applications.ux.TextEditor.implementation.enrichHTML(actorData.genericNotes)
  }

  context.traits = actorData.traits
  context.conditions = actorData.conditions

  if (
    context.currentActorType === 'vampire' ||
    (context.gamesystem === 'vampire' && context.settings.enableDisciplines === true)
  ) {
    context.showDisciplines = true
    context.disciplines = await prepareDisciplinePowers(actorData.disciplines)
  }

  if (
    context.currentActorType === 'hunter' ||
    (context.gamesystem === 'hunter' && context.settings.enableEdges === true)
  ) {
    context.showEdges = true
    context.edges = await prepareEdgePowers(actorData.edges)
  }

  if (
    context.currentActorType === 'werewolf' ||
    (context.gamesystem === 'werewolf' && context.settings.enableGifts === true)
  ) {
    context.showGifts = true
    context.gifts = await prepareGiftPowers(actorData.gifts)
  }

  if (context.currentActorType === 'spirit') {
    context.manifestation = actorData.manifestation
    context.enrichedManifestation =
      await foundry.applications.ux.TextEditor.implementation.enrichHTML(actorData.manifestation)
  }

  return context
}

export const prepareGroupMembersContext = async function (context, actor) {
  const actorData = actor.system

  // Tab data
  context.tab = context.tabs.members

  // Part-specific data
  // Push each group member's data to the groupMembers list\
  context.groupMembers = []
  if (actorData.members) {
    actorData.members.forEach((actorID) => {
      const actor = fromUuidSync(actorID)
      context.groupMembers.push(actor)
    })
  }

  return context
}

export const prepareGroupFeaturesContext = async function (context, actor) {
  const actorData = actor.system
  const actorHeaders = actorData.headers

  // Tab data
  context.tab = context.tabs.features

  // Part-specific data
  context.concept = actorHeaders.concept
  context.chronicle = actorHeaders.chronicle
  context.features = actorData.features
  context.tenets = actorHeaders.tenets
  context.enrichedTenets = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorHeaders.tenets
  )
  context.biography = actorData.biography
  context.enrichedBiography = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
    actorData.biography
  )

  return context
}
