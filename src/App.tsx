/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PhoneShell } from "./features/phone/PhoneShell";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 p-4 md:p-8">
      <PhoneShell characterId="hero-123" />
    </div>
  );
}
