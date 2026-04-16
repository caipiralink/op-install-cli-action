import {
	CliInstaller,
	cliUrlBuilder,
	type SupportedPlatform,
} from "./cli-installer";
import type { Installer } from "./installer";

/** Installs the 1Password CLI on Linux. */
export class LinuxInstaller extends CliInstaller implements Installer {
	private readonly platform: SupportedPlatform = "linux"; // Node.js platform identifier for Linux

	/** Downloads and installs the Linux CLI binary. */
	public async installCli(): Promise<void> {
		const urlBuilder = cliUrlBuilder[this.platform];
		await super.install(urlBuilder(this.version, this.arch));
	}
}
