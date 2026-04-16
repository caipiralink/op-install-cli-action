import { execFile } from "child_process";
import * as fs from "fs";
import * as path from "path";
import { promisify } from "util";

import * as core from "@actions/core";
import * as tc from "@actions/tool-cache";

import {
	CliInstaller,
	cliUrlBuilder,
	type SupportedPlatform,
} from "./cli-installer";
import { type Installer } from "./installer";

const execFileAsync = promisify(execFile);

/** Installs the 1Password CLI on macOS. */
export class MacOsInstaller extends CliInstaller implements Installer {
	private readonly platform: SupportedPlatform = "darwin"; // Node.js platform identifier for macOS

	/** Downloads and installs the macOS CLI package. */
	public async installCli(): Promise<void> {
		const urlBuilder = cliUrlBuilder[this.platform];
		await this.install(urlBuilder(this.version, this.arch));
	}

	/** Handles .pkg extraction since @actions/tool-cache does not support .pkg files. */
	public override async install(downloadUrl: string): Promise<void> {
		console.info(`Downloading 1Password CLI from: ${downloadUrl}`);
		const pkgPath = await tc.downloadTool(downloadUrl);
		const pkgWithExtension = `${pkgPath}.pkg`;
		fs.renameSync(pkgPath, pkgWithExtension);

		const expandDir = "temp-pkg";
		await execFileAsync("pkgutil", ["--expand", pkgWithExtension, expandDir]);
		const payloadPath = path.join(expandDir, "op.pkg", "Payload");
		console.info("Installing 1Password CLI");
		const cliPath = await tc.extractTar(payloadPath);
		core.addPath(cliPath);

		fs.rmSync(expandDir, { recursive: true, force: true });
		fs.rmSync(pkgPath, { force: true });

		core.info("1Password CLI installed");
	}
}
