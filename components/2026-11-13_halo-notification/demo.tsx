"use client";

import { HaloPolishedNotification } from "@/components/ui/halo-notification";
import { AnimatePresence } from "motion/react";
import * as React from "react";

export default function HaloNotificationDemo() {
  const [visible, setVisible] = React.useState(true);

  return (
    <div className="flex w-full h-screen items-center justify-center">
      <AnimatePresence mode="wait">
        {visible ? (
          <HaloPolishedNotification
            className="max-w-sm"
            title="Saved to workspace"
            description="Your changes are synced. You can continue editing or invite collaborators from the share menu."
            onDismiss={() => setVisible(false)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
