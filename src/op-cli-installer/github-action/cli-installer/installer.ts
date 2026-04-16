import os from "os";

import { LinuxInstaller } from "./linux";
import { MacOsInstaller } from "./macos";
import { WindowsInstaller } from "./windows";

export interface Installer {
	installCli(): Promise<void>;
}

const installerFactory: Record<
	string,
	(new (version: string, archOverride?: string) => Installer) | undefined
> = {
	linux: LinuxInstaller,
	darwin: MacOsInstaller,
	win32: WindowsInstaller,
};

/** Creates a platform-specific CLI installer. */
export const newCliInstaller = (
	version: string,
	archOverride?: string,
): Installer => {
	const platform = os.platform();
	const InstallerClass = installerFactory[platform];

	if (!InstallerClass) {
		throw new Error(`Unsupported platform: ${platform}`);
	}

	return new InstallerClass(version, archOverride);
};
