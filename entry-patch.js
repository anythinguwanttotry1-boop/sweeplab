const fs = require('fs');

// Trade history is persistent. Do not reset it on deploy.

const statsFile = 'stats-patch.js';
let stats = fs.readFileSync(statsFile, 'utf8');
if (!stats.includes("require('./open-trade-monitor-patch.js');")) {
  stats = stats.replace("require('./server.js');", "require('./open-trade-monitor-patch.js');");
  fs.writeFileSync(statsFile, stats);
}

// SweepLab now runs on Twelve Data only. OANDA/MT5 compatibility files remain
// in the repository but are not part of the production startup chain.


require('./stability-patch.js');
