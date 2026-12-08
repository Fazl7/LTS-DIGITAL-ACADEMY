import Image from "next/image";

import { SiteLoaderDismiss } from "./SiteLoaderDismiss";

export function SiteLoader() {
  return (
    <>
      <div
        id="x-site-loader"
        className="x-site-loader"
        role="status"
        aria-label="Loading Live to Smile"
      >
        <div className="x-site-loader-content">
          <div className="x-site-loader-mark">
            <span className="x-site-loader-ring" aria-hidden="true" />
            <Image
              className="x-site-loader-logo"
              src="/images/logo.jpg"
              alt=""
              aria-hidden="true"
              width={120}
              height={120}
              sizes="(max-width: 640px) 96px, 120px"
              preload
            />
          </div>
          <span className="x-site-loader-progress" aria-hidden="true">
            <span className="x-site-loader-progress-fill" />
          </span>
        </div>
      </div>
      <SiteLoaderDismiss />
    </>
  );
}
