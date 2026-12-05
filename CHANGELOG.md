# Changelog

## 0.3.7

- Added configurable automatic printer switching, with an option to include only active printers.
- Improved scaling of supported cloud print previews by trimming transparent margins.
- Hid unavailable printer telemetry cards and moved alert-code settings under Advanced.

## 0.3.6

- Added left and right swipe navigation between AMS units on the touchscreen Filament page.

## 0.3.5

- Improved touchscreen printer switching and added drag scrolling.
- Redesigned the Status view, aligned desktop navigation with touchscreen pages, and improved touchscreen dark-mode contrast.
- Added a Benchy print and preview to demo mode, with refreshed touchscreen screenshots.

## 0.3.4

- Added quick printer switching to the touchscreen navigation when multiple printers are available.
- Replaced default dropdown menus with themed controls on desktop and touchscreen.
- Enforced secure TLS protocol versions for printer connections.
- Added an advanced update channel for opting in to prereleases, with manual development prereleases and automatic main-to-dev synchronization.
- Moved demo mode into advanced settings.

## 0.3.3

- The dashboard page now reloads itself after an update, so a kiosk without a keyboard shows the new version.

## 0.3.2

- On the touchscreen, printer alerts now appear as a count badge on the Status button instead of a banner. The badge is coloured by severity and pulses for errors.

## 0.3.1

- The updater now flushes files to disk before restarting, reducing the risk of empty files after a power loss.

## 0.3.0

- Printer alerts now show only items the printer itself displays (error, warning, notification) and are coloured by severity.
- Alerts show descriptions from the Bambu HMS wiki for each configured printer model, with a setting to show the raw codes.
- Added a local description for the E1 purifier high PM2.5 alert.

## 0.2.0

- Added printer status details, alerts, and reported USB storage capacity to both views.
- Labelled AMS slots by unit, such as A1-A4 and B1-B4.
- Preserved partial updates for nozzle, fan, and light telemetry.

## 0.1.1

- Improved the touchscreen filament layout and readability.
- Added example remaining filament percentages to demo mode.

## 0.1.0

- Added desktop and touchscreen dashboards for Bambu Cloud printer status.
- Added print previews, temperatures, air purifier readings, and AMS filament status.
- Added light and dark themes and a three-printer demo mode.
- Added optional remembered sessions and Raspberry Pi kiosk installation.
- Added version information and in-app checks for stable GitHub releases.
