import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - GetSolutions",
  description:
    "Privacy policy for GetSolutions apps and websites, including LineCheck, Critter Scale, Kinu Tumble, and Bonkers Run. Covers local processing, Apple Health, Health Connect, optional AI features, ads, purchases, game services, and support.",
  openGraph: {
    title: "Privacy Policy - GetSolutions",
    description:
      "Privacy policy for GetSolutions apps and websites, including LineCheck, Critter Scale, Kinu Tumble, and Bonkers Run.",
    url: "https://getsolutions.app/privacy",
    type: "website"
  },
  alternates: {
    canonical: "https://getsolutions.app/privacy"
  }
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-bold text-neutral-950 mb-6">
          Privacy Policy
        </h1>
        <p className="text-sm text-neutral-500 mb-12">
          Last updated: 21 December 2026
        </p>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Overview</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              GetSolutions builds utility apps and websites with a bias toward local processing and restrained data
              collection. This policy applies to GetSolutions apps and websites, including GetPDF, Smart Resume,
              LineCheck, Critter Scale, Kinu Tumble, Bonkers Run, GetPDF.me, and GetSolutions.app.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Different apps use different data flows. Many features run entirely on-device or in-browser. Some
              optional features, especially AI-assisted features, require information to be sent to our service
              providers so the feature can work.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">What We Collect</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              We collect only the information needed to run the product you choose to use. Depending on the app and
              feature, that may include:
            </p>
            <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
              <li><strong>Content you choose to process:</strong> such as files, screenshots, photos, or text submitted to an optional feature.</li>
              <li><strong>Purchase and entitlement status:</strong> to unlock paid features and restore purchases.</li>
              <li><strong>Basic technical and usage information:</strong> such as crash data, diagnostics, app launches, ad interactions, and feature usage where analytics or ad services are enabled.</li>
              <li><strong>Support communications:</strong> if you email us for help.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">What Stays Local</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Many GetSolutions features are designed to stay on your device or in your browser. Examples include
              document editing, local file manipulation, image enhancement, scanning workflows, and other utilities
              that do not need a server round-trip to function.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Where a feature is local-only, we do not upload that content to our servers just to process it.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">LineCheck-Specific Privacy Details</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              LineCheck includes both local features and optional AI-assisted features. Most saved scan history,
              reminders, notes, and images are stored locally on the device unless you use a feature that requires
              remote processing.
            </p>
            <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
              <li><strong>Local storage:</strong> test photos, thumbnails, notes, scan history, reminders, cycle and daily logs, and calendar-related settings are generally stored on-device.</li>
              <li><strong>iCloud sync (iPhone and iPad):</strong> if iCloud is enabled on your device, LineCheck syncs your data through your own private iCloud database so it is available on your other devices. This is handled by Apple, and we cannot access it.</li>
              <li><strong>About you:</strong> details you choose to add, such as your name, age, height, weight, cycle details, reproductive-health conditions, contraception, and supplements, are stored on your device and used to tailor predictions and explanations.</li>
              <li><strong>Apple Health (iPhone):</strong> if you connect Apple Health, LineCheck reads only the types you allow: menstrual flow and spotting, basal body temperature, Apple Watch wrist temperature, cervical mucus, sexual activity, ovulation, pregnancy, and progesterone test results, cycle-related symptoms, contraception, pregnancy and lactation status, sleep, resting heart rate, heart rate variability, steps, walking and running distance, active energy, exercise time, workouts, height, weight, water, and date of birth. It can also save the temperature, weight, and water you log in LineCheck back to Apple Health. LineCheck processes these records on your device for the Health Dashboard, calendar, predictions and insights. An imported LH surge can refine ovulation and next-period estimates. While sync is on, LineCheck keeps a protected index of sample IDs and readings on your device to match changes and deletions. This index is excluded from backups. Deleting a source entry can remove the matching import at sync. Manual changes and older records that can no longer be matched may remain.</li>
              <li><strong>Test reads:</strong> Luna Check reads pregnancy and ovulation test photos on your device using LineCheck's own built-in AI models. Test photos are not uploaded to a server for analysis. Rechecks also run on-device. In versions that offer offline notes from the first scan, your device writes result notes, comparisons, progression summaries and weekly updates even if the model download fails.</li>
              <li><strong>Luna chat.</strong> When you send a message, LineCheck may send your message, your first name, recent scan context, reminder context, user-entered notes, cycle context, your About you details, observations LineCheck has noticed, a short summary of recent Apple Health readings (such as sleep, resting heart rate, heart rate variability, activity, and weight), and the same pseudonymous safety identifier. This is sent through our server to our AI provider, OpenAI, to answer your request. Earlier versions may also send this context for written notes, weekly updates and comparisons when the first model is unavailable. Our server does not store the content of these requests. OpenAI may retain API data for a limited period (currently up to 30 days) for abuse monitoring under its own policies.</li>
              <li><strong>Android storage.</strong> LineCheck saves your records on your phone. Depending on Android settings, records can be included in Google backup or device transfer. We cannot access your backup. LineCheck for Android does not use iCloud or sync with LineCheck on iPhone.</li>
              <li><strong>Ads:</strong> free tiers may display ads. Ad providers may collect device- or ad-related data needed to deliver and measure those ads.</li>
              <li><strong>Purchases:</strong> purchase status is used to unlock Pro features and restore entitlements. Purchases are made through the App Store on iPhone and iPad, and through Google Play on Android.</li>
            </ul>
            <p className="text-neutral-700 leading-relaxed mb-4">
              LineCheck deals with sensitive reproductive-health-related information. We do not use that sensitive
              information for cross-app tracking. We use it only to provide the feature you chose to run.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              <strong>Apple Health data is never used for advertising or marketing, never sold, and never shared
              with ad networks, data brokers, or information resellers.</strong> It is not used for tracking. It
              can be included in the requests described above. You can disconnect Apple Health at any time in LineCheck's Settings or in the Health app,
              and delete your LineCheck data from Settings.
            </p>
            <h3 id="health-connect" className="text-xl font-bold text-neutral-950 mb-4">LineCheck and Health Connect on Android</h3>
            <p className="text-neutral-700 leading-relaxed mb-4">
              In versions that support Health Connect, connecting is optional. In LineCheck, open Settings → Sync,
              then choose the categories you want to share in Android. You can keep logging by hand if you decline.
            </p>
            <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
              <li><strong>Cycle and fertility.</strong> Period dates and flow, bleeding between periods, basal body temperature, cervical mucus, sexual activity (including protection if recorded) and ovulation test results can fill your calendar and charts. Period dates, basal body temperature and positive ovulation tests can update cycle estimates. The Health Dashboard shows imported readings and test results.</li>
              <li><strong>Wrist temperature.</strong> On supported phones, you can allow LineCheck to read skin temperature. It uses only records marked as measured at the wrist. If the device provides a baseline, LineCheck calculates daily wrist temperatures. Otherwise, it shows changes relative to the device’s baseline separately. The calendar, Health Dashboard, cycle trends and weekly summaries use these values on your phone. LineCheck keeps wrist readings separate from basal body temperature and never writes them to Health Connect.</li>
              <li><strong>Sleep and cycle estimates.</strong> If you allow access to both Skin temperature and Sleep, supported versions of LineCheck compare the time of each wrist reading with the sleep stages recorded by your device. LineCheck looks for your main sleep session with at least four hours marked asleep. It saves a separate average on your phone using only wrist readings with a device baseline taken during those sleep stages. To avoid combining readings from different sources, LineCheck also saves a code calculated from the recording app and device details. If you have too few basal body temperature readings, a sustained rise in these averages can help LineCheck estimate when you may have ovulated and when to expect your next period. This does not confirm ovulation.</li>
              <li><strong>Measurements and hydration.</strong> Height and weight can fill your profile. Weight and water intake appear in daily logs and trends.</li>
              <li><strong>Sleep, activity and heart measurements.</strong> LineCheck reads sleep sessions, steps, distance, active calories, exercise duration, resting heart rate and heart rate variability for daily summaries. Selected readings also appear in cycle phase trends and weekly averages calculated on your phone.</li>
              <li><strong>Saving to Health Connect.</strong> With separate write permissions, LineCheck can add, update or remove its own entries for basal body temperature, weight and water you log in LineCheck. Other apps you authorize in Health Connect can read those entries.</li>
              <li><strong>History and background access.</strong> If you allow history, LineCheck can import up to two years of past records to show earlier cycles and trends. On supported phones, turning on Background sync and granting permission lets LineCheck read your selected categories while the app is closed. You can switch this off separately.</li>
            </ul>
            <p className="text-neutral-700 leading-relaxed mb-4">
              LineCheck stores imported records in its private Android app storage. Android controls access to Health Connect by permission.
              Imports can appear in your device backup, transfers to a new phone and reports you choose to export.
              When you send a message in Luna chat, relevant profile, cycle and daily log details may include
              imported information such as weight, basal body temperature or period dates. This context can also include
              estimated cycle dates based on wrist temperature during sleep. LineCheck does not automatically add
              wrist readings, wrist temperature averages or sleep stages to Luna chat. LineCheck sends this context over HTTPS
              through our server to OpenAI under the processing and retention terms described above. Earlier versions can also send this context for written guidance when the first model is unavailable.
              The Health Connect averages shown alongside a weekly report are calculated locally and are not sent to OpenAI.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              We use Health Connect data only for these user-facing features. We do not sell it, use it for ads,
              marketing or tracking, or share it with advertising networks, data brokers or resellers.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Turn off sync in LineCheck to stop new transfers, or revoke individual permissions in Health Connect.
              Disconnecting leaves earlier imports in place. In versions with the Health Dashboard, LineCheck uses
              record IDs and change notifications to update or remove matching imports during sync. Manual edits,
              protected cycle history and older records outside the accessible history or without a matching
              deletion notice may remain. Settings → Delete All Data removes
              the local copies. Manage records already written to Health Connect in Android’s Health Connect settings.
              Manage backups through Android and any copies you exported where you saved or shared them.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Critter Scale-Specific Privacy Details</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Critter Scale is a game that runs on your device. It has no accounts, no AI features, and no chat, and
              it does not ask for access to your camera, photos, microphone, contacts, or location.
            </p>
            <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
              <li><strong>Local storage:</strong> high scores, run statistics, settings, tutorial progress, chosen cosmetics, and purchase status are saved on your device. We do not receive a copy.</li>
              <li><strong>Ads:</strong> the free version shows banner ads and occasional full-screen ads between runs, served by Google AdMob. Google may collect device identifiers, approximate location derived from IP address, and ad interaction data to deliver, measure, and limit fraud in those ads. On iOS, Critter Scale asks for App Tracking Transparency permission before any ad personalization that relies on tracking; if you decline, ads are shown without that tracking. Where required, such as in the EEA, UK, and Switzerland, a consent message lets you choose how your data is used for ads.</li>
              <li><strong>Purchases:</strong> Remove Ads and the Supporter Pack are one-time purchases processed by Apple. We receive only the entitlement status needed to unlock them and restore them; we never see your payment details.</li>
              <li><strong>Game Center:</strong> if you are signed in to Game Center, your score and Game Center player profile are submitted to Apple so leaderboards can work. This is handled by Apple under its own privacy policy.</li>
              <li><strong>Diagnostics:</strong> crash and performance data may be shared with us through Apple if you have enabled sharing with app developers in your device settings.</li>
            </ul>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Buying Remove Ads or the Supporter Pack stops ads from loading, which also stops the ad-related data
              collection described above.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Kinu Tumble-Specific Privacy Details</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Kinu Tumble is a game that runs on your device. It has no accounts, no AI features, and no chat, and
              it does not ask for access to your camera, photos, microphone, contacts, or location.
            </p>
            <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
              <li><strong>Local storage:</strong> run progress, unlocked flavours, outfits, boxes, rooms, settings, and purchase status are saved on your device. We do not receive a copy.</li>
              <li><strong>Ads:</strong> the free version may show ads. Ad providers may collect device identifiers, approximate location derived from IP address, and ad interaction data to deliver, measure, and limit fraud in those ads. On iOS, Kinu Tumble asks for App Tracking Transparency permission before any ad personalization that relies on tracking; if you decline, ads are shown without that tracking. Where required, such as in the EEA, UK, and Switzerland, a consent message lets you choose how your data is used for ads.</li>
              <li><strong>Purchases:</strong> optional purchases such as ad removal or cosmetic content are processed by Apple. We receive only the entitlement status needed to unlock and restore them; we never see your payment details.</li>
              <li><strong>Game Center:</strong> if you are signed in to Game Center, your score and Game Center player profile are submitted to Apple so leaderboards can work. This is handled by Apple under its own privacy policy.</li>
              <li><strong>Diagnostics:</strong> crash and performance data may be shared with us through Apple if you have enabled sharing with app developers in your device settings.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 id="bonkers-run" className="text-2xl font-bold text-neutral-950 mb-4">Bonkers Run-Specific Privacy Details</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              You can play Bonkers Run without creating an account with us. The game has no AI features or chat
              and does not request access to your camera, photos, microphone, contacts, or device location.
            </p>
            <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
              <li><strong>Local storage.</strong> The game saves progress, unlocks, upgrades, statistics, settings, Silver and Bonkbux balances, owned accessories, and purchase status on your device.</li>
              <li><strong>Ads.</strong> Google AdMob serves occasional full-screen ads between runs and optional rewarded ads for revives. Google may collect device identifiers, approximate location estimated from your IP address, and ad interactions to deliver and measure ads and prevent fraud. Buying Remove Ads stops the game from requesting these ads.</li>
              <li><strong>Ad choices.</strong> Where required, including in the EEA, UK, and Switzerland, Google’s User Messaging Platform lets you choose how your data is used for ads. You can revisit these choices in Settings → Ad Privacy Options when available. On iOS, Bonkers Run asks for App Tracking Transparency permission before any ad personalization that relies on tracking. If you decline, ads are shown without that tracking.</li>
            </ul>

            <h3 id="bonkers-run-android" className="text-xl font-bold text-neutral-950 mb-4">Bonkers Run on Android</h3>
            <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
              <li><strong>Google Play Games.</strong> If you’re signed in, the game automatically sends earned achievements to Google. The game keeps your player ID in memory during the session to avoid sending duplicates. Your Play Games profile settings control who can see your achievements. Your full game save stays separate from Play Games.</li>
              <li><strong>Google AdMob.</strong> On Android, Google may collect and share your IP address, approximate location, advertising ID, app set ID, and identifiers linked to signed-in accounts. It may also collect and share app launches, taps, video views, crash logs, and performance data. Google uses this information for advertising, analytics, and fraud prevention.</li>
              <li><strong>Google Play purchases.</strong> Google Play processes payments. When the game starts, it checks for previous purchases to restore Remove Ads and deliver pending orders. To avoid crediting Bonkbux twice, the game saves a digital fingerprint of each recent purchase token on your device. We never receive your card details.</li>
              <li><strong>Unity In-App Purchasing.</strong> Unity processes purchase and receipt details, including product, price, and transaction ID. It may also process user, device, app, and session identifiers, device model, operating system, language, and country estimated from your IP address. Unity uses these details to handle purchases, prevent duplicates, and report revenue.</li>
              <li><strong>Diagnostics.</strong> Play Games and Unity collect usage and technical data to maintain and improve their services. Unity’s purchase service collects crash logs and performance data. If you allow Android to share diagnostics, Google Play may also share crash and performance reports with us.</li>
            </ul>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Google AdMob, Play Games, and Unity In-App Purchasing encrypt data in transit. Unity keeps transaction
              records as needed to provide its service, prevent duplicate purchases, and report revenue. It keeps
              purchase service logs for 30 days. <a className="underline" href="https://policies.google.com/technologies/retention">Google’s retention periods</a> depend on the type of data and why it was collected.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              To erase your local progress and balances, clear Bonkers Run’s storage in Android Settings. Android
              backup or device transfer may restore a copy, depending on your settings. You can separately{" "}
              <a className="underline" href="https://support.google.com/googleplay/answer/9130646">delete Bonkers Run data from your Play Games profile</a>.
              Achievements may sync again if you keep your local save and sign in. These steps do not erase Google
              Play purchase records. For help accessing or deleting data we handle, including purchase records or
              emailed ad reports, contact <a className="underline" href="mailto:info@getsolutions.app">info@getsolutions.app</a>.
              For records Unity keeps for its own purposes, you can{" "}
              <a className="underline" href="https://docs.unity.com/en-us/iap/privacy-and-consent/overview#data-subject-requests">request access or deletion directly from Unity</a>.
            </p>

            <h3 className="text-xl font-bold text-neutral-950 mb-4">Bonkers Run on iPhone and iPad</h3>
            <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
              <li><strong>iCloud sync (iPhone and iPad):</strong> if iCloud is enabled on your device, a copy of your game progress is stored in your own iCloud account so it survives a reinstall and follows you to a new device. This is handled by Apple, and we cannot access it.</li>
              <li><strong>Purchases:</strong> Remove Ads and Bonkbux packs are processed by Apple. We receive only the transaction and entitlement information needed to deliver and restore them; we never see your payment details.</li>
              <li><strong>Game Center:</strong> if you are signed in to Game Center, your scores, achievements, and Game Center player profile are submitted to Apple so leaderboards and achievements can work. This is handled by Apple under its own privacy policy.</li>
              <li><strong>Diagnostics:</strong> crash and performance data may be shared with us through Apple if you have enabled sharing with app developers in your device settings.</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">AI Features Across Our Apps</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Some GetSolutions apps offer optional AI features. When you use them, the content you submit and the
              minimum related context required for the feature may be sent to third-party AI or hosting providers for
              processing. We use those providers to return the requested result to you.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              We do not treat optional AI features as blanket permission to collect unrelated personal data. The data
              sent should stay tied to the feature you intentionally invoked.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Third-Party Services</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Depending on the app and feature, we may use third-party services such as:
            </p>
            <ul className="list-disc pl-6 text-neutral-700 space-y-2 mb-4">
              <li><strong>Apple iCloud:</strong> to sync game progress between your devices in games such as Bonkers Run, using your own iCloud account.</li>
              <li><strong>Apple App Store and Google Play:</strong> app distribution, updates, subscriptions, and purchase handling.</li>
              <li><strong>Cloud hosting and API providers:</strong> to support optional online and AI-assisted features.</li>
              <li><strong>Ad networks:</strong> for free tiers that show ads, including Google AdMob.</li>
              <li><strong>Apple Game Center:</strong> for leaderboards and achievements in games such as Critter Scale, Kinu Tumble, and Bonkers Run.</li>
              <li><strong>Google Play Games</strong> syncs achievements for signed-in Bonkers Run players on Android.</li>
              <li><strong>Unity In-App Purchasing</strong> helps deliver purchases and report revenue in Bonkers Run on Android.</li>
              <li><strong>Analytics or diagnostics tools:</strong> where enabled to understand stability and product usage.</li>
            </ul>
            <p className="text-neutral-700 leading-relaxed mb-4">
              These providers operate under their own privacy policies. We try to use providers that are fit for the
              purpose and avoid collecting more than the feature needs.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Permissions</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Our apps may request permissions such as camera, photos, notifications, Apple Health, Health Connect, biometrics,
              storage, or internet access when those permissions are needed for the app’s actual workflow. We do not ask for
              unrelated permissions just because we can.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Retention</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Local-only data stays on your device until you delete it, uninstall the app, or your device clears it.
              Server-side retention depends on the feature and provider involved. Where a feature is intended to be
              transient, we aim to keep retention limited to what is reasonably necessary to complete the request,
              secure the service, enforce entitlements, and debug operational issues.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Age Ratings and Children's Privacy</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Each GetSolutions app has its own intended audience and age rating, shown on its App Store or Google
              Play listing. Some apps cover adult topics and are intended only for adults, such as LineCheck
              (reproductive health). Bonkers Run is intended for teens and adults aged 13 and older.
              Higher age restrictions may apply in your region. Critter Scale and our document utilities
              are made for a general audience.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              None of our apps are designed specifically for children, and we do not knowingly collect personal
              information from children under 13, or the minimum age of digital consent where you live.
              You can play Critter Scale, Kinu Tumble, and Bonkers Run without giving us contact details
              or creating an account with us. These games may use
              data to run and improve the game, show ads, process purchases, and support optional game services.
              A parent or guardian should review an app's age rating and store listing before a child uses it.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              If you believe a child has provided us personal information, contact us and we will review and, where
              appropriate, delete it.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Security</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              We use reasonable technical and organizational measures appropriate to the size of the business and the
              nature of the product. No service can promise perfect security, but we do try to keep the data path as
              narrow as possible.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Your Choices and Rights</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              You can often avoid remote processing entirely by using local-only features, declining optional
              permissions, or not using optional AI features. You may also uninstall an app, delete local content,
              or contact us about privacy questions or requests.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Changes to This Policy</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              We may update this policy as our apps, providers, or legal obligations change. When we do, we will
              update the date above and publish the revised version here.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-950 mb-4">Contact</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Questions about this privacy policy or our privacy practices can be sent to:
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              <strong>Email:</strong> info@getsolutions.app
            </p>
          </section>

          <section className="mb-8 bg-[#f7f6f3] rounded-xl p-6">
            <h3 className="text-xl font-bold text-neutral-950 mb-3">Plain-English Summary</h3>
            <p className="text-neutral-700 leading-relaxed">
              Most of our products try to keep work local. Some optional features, especially AI features, need data
              to be sent out so they can function. For LineCheck, Luna Check and rechecks read test photos on your
              device without uploading them for analysis. Saved records can use your private iCloud or Android backup,
              if enabled. Luna chat can send your message, result and cycle context,
              and summaries of recent Health readings as described above, to answer the request. Data from Apple Health and Health Connect
              is never used for ads or sold. Critter Scale, Kinu Tumble, and Bonkers Run save progress on your device.
              They may use ad services, store purchases, and diagnostics. On iPhone and iPad, they support Game Center
              and Bonkers Run can sync progress through your iCloud. On Android, Bonkers Run uses Google Play and
              Unity for purchases and syncs achievements when you’re signed in to Play Games.
            </p>
          </section>
        </div>
      </div>

      <footer className="bg-neutral-950 text-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <a href="/" className="text-2xl font-bold mb-2 hover:text-white transition-colors">
                Get<span className="text-[#9b5614]">Solutions</span>
              </a>
              <p className="text-neutral-400">Building better apps.</p>
            </div>

            <div className="flex flex-col items-center md:items-end">
              <p className="text-neutral-400 text-sm mb-2">
                © 2026 GetSolutions. All rights reserved.
              </p>
              <div className="flex gap-6 flex-wrap justify-center md:justify-end">
                <a href="/privacy" className="text-neutral-400 hover:text-white transition-colors underline">
                  Privacy Policy
                </a>
                <a href="/terms" className="text-neutral-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="/contact" className="text-neutral-400 hover:text-white transition-colors">
                  Contact
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
