import {
	CliInstaller,
	cliUrlBuilder,
	type SupportedPlatform,
} from "./cli-installer";
import type { Installer } from "./installer";

/** Installs the 1Password CLI on Windows. */
export class WindowsInstaller extends CliInstaller implements Installer {
	private readonly platform: SupportedPlatform = "win32"; // Node.js platform identifier for Windows

	/** Downloads and installs the Windows CLI binary. */
	public async installCli(): Promise<void> {
		const urlBuilder = cliUrlBuilder[this.platform];
		await super.install(urlBuilder(this.version, this.arch));
	}
}
