import { useEffect, useRef } from 'react';

/**
 * Skylar's Momence class schedule plugin: her live classes, with booking and
 * checkout handled by Momence. This is the snippet from Momence's Studio Setup >
 * Add to Website, mounted from React.
 *
 * The plugin is an ES module: when it runs, it reads its settings from its
 * script tag (matched by a src ending in host-schedule.js) and renders into
 * #momence-plugin-host-schedule, creating that element only if it is missing.
 * A browser runs a module only once per page, so the schedule is created once
 * and kept alive: leaving the Schedule page parks it in a hidden holder, and
 * coming back moves it into place again.
 */
let schedule: { target: HTMLDivElement; script: HTMLScriptElement; parking: HTMLDivElement } | null = null;

function createSchedule(hostId: string) {
  const target = document.createElement('div');
  target.id = 'momence-plugin-host-schedule';
  const script = document.createElement('script');
  script.type = 'module';
  script.async = true;
  script.setAttribute('host_id', hostId);
  script.setAttribute('teacher_ids', '[]');
  script.setAttribute('location_ids', '[]');
  script.setAttribute('tag_ids', '[]');
  script.setAttribute('default_filter', 'show-all');
  script.src = 'https://momence.com/plugin/host-schedule/host-schedule.js';
  const parking = document.createElement('div');
  parking.hidden = true;
  document.body.append(parking);
  return { target, script, parking };
}

export function MomenceSchedule({ hostId }: { hostId: string }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = container.current;
    if (!host) return;
    schedule ??= createSchedule(hostId);
    const { target, script, parking } = schedule;
    // The script runs when first inserted; moving it later does not run it again.
    host.append(target, script);
    return () => parking.append(target, script);
  }, [hostId]);

  return <div ref={container} className="momence-schedule" />;
}
