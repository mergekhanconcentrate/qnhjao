#!/usr/bin/env bun
// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { runCli } from "./cli.ts";

process.exit(await runCli(process.argv.slice(2)));
