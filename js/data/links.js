/* NCLEX Prep — links earlier questions to their lessons (so "Practice now" on a lesson includes them). */
(function () {
  const map = {
    bcc1: 'bcc-nutrition', bcc2: 'bcc-skin', bcc3: 'bcc-mobility', bcc4: 'bcc-elim', bcc5: 'bcc-nutrition', bcc6: 'bcc-nutrition',
    b2bcc1: 'bcc-pain', b2bcc2: 'bcc-hygiene', b2bcc3: 'bcc-mobility', b2bcc4: 'bcc-elim', b2bcc5: 'bcc-mobility', b2bcc6: 'bcc-nutrition',
    b2bcc7: 'bcc-pain', b2bcc8: 'bcc-hygiene',
    moc1: 'moc-priority', moc2: 'moc-delegation', moc3: 'moc-legal', moc4: 'moc-delegation', moc5: 'moc-disaster', moc6: 'moc-legal',
    b2moc1: 'moc-delegation', b2moc2: 'moc-legal', b2moc3: 'moc-legal', b2moc4: 'moc-legal', b2moc5: 'moc-priority', b2moc6: 'moc-legal',
    b2moc7: 'moc-delegation', b2moc8: 'moc-legal', b2moc9: 'moc-legal', b2moc10: 'moc-comm',
    rrp1: 'labs', rrp2: 'rrp-diagnostics', rrp3: 'rrp-periop', rrp4: 'rrp-therapies', rrp5: 'rrp-therapies', rrp6: 'abg', rrp7: 'rrp-diagnostics', rrp8: 'rrp-periop',
    b2rrp1: 'rrp-periop', b2rrp2: 'rrp-periop', b2rrp3: 'rrp-diagnostics', b2rrp4: 'rrp-periop', b2rrp5: 'rrp-therapies', b2rrp6: 'labs', b2rrp7: 'rrp-periop',
    b2rrp8: 'abg', b2rrp9: 'rrp-therapies', b2rrp10: 'rrp-periop',
    ph1: 'ph-cardio', ph3: 'ph-cardio', ph4: 'ph-endo', ph5: 'ph-cardio', ph6: 'ph-antiinf', ph7: 'ph-iv', ph8: 'ph-neuro', ph9: 'ph-principles', ph10: 'ph-cardio',
    ph11: 'ph-endo', ph12: 'ph-endo', b2ph2: 'ph-iv', b2ph3: 'ph-other', b2ph4: 'ph-other', b2ph5: 'ph-cardio', b2ph6: 'ph-neuro', b2ph7: 'ph-cardio',
    b2ph8: 'ph-principles', b2ph9: 'ph-principles', b2ph10: 'ph-cardio',
    sic1: 'sic-infection', sic2: 'sic-infection', sic3: 'sic-infection', sic4: 'sic-safety', sic5: 'sic-safety', sic6: 'sic-safety', sic7: 'sic-infection',
    b2sic1: 'sic-infection', b2sic2: 'sic-safety', b2sic3: 'sic-errors', b2sic4: 'sic-safety', b2sic5: 'sic-infection', b2sic6: 'sic-errors', b2sic7: 'sic-safety',
    hpm1: 'hpm-postpartum', hpm2: 'hpm-preg', hpm3: 'hpm-newborn', hpm4: 'hpm-labor', hpm5: 'hpm-preg', hpm6: 'hpm-growth', hpm7: 'hpm-adult',
    b2hpm1: 'hpm-growth', b2hpm2: 'hpm-newborn', b2hpm3: 'hpm-postpartum', b2hpm4: 'hpm-growth', b2hpm5: 'hpm-adult', b2hpm6: 'sic-safety', b2hpm7: 'hpm-preg',
    pa1: 'pa-endo', pa2: 'pa-endo', pa3: 'pa-neuro', pa4: 'pa-neuro', pa5: 'pa-cardiac', pa6: 'pa-resp', pa7: 'pa-shock', pa8: 'pa-renal', pa9: 'pa-resp', pa10: 'pa-endo', pa11: 'pa-shock', pa12: 'pa-cardiac',
    b2pa1: 'pa-shock', b2pa2: 'pa-gi', b2pa3: 'pa-neuro', b2pa4: 'pa-heme', b2pa5: 'pa-shock', b2pa6: 'pa-endo', b2pa7: 'pa-gi', b2pa8: 'pa-gi', b2pa9: 'pa-musculo'
  };
  window.NCLEX_QUESTIONS.forEach(q => { if (map[q.id] && !q.lesson) q.lesson = map[q.id]; });
})();
