# Udemy Progress Tracker

A Tampermonkey userscript that enhances Udemy's course progress display with detailed time tracking information.

## Features

- **Total Runtime** - Shows complete course duration
- **Time Remaining** - Calculates unwatched content time
- **Percentage Remaining** - Visual progress indicator
- **Seamless Integration** - Enhances existing Udemy progress UI

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) browser extension
2. Click [here](udemy-progress-tracker.user.js) to install the script
3. Navigate to any Udemy course learning page
4. Enhanced progress info appears below the existing progress button

## How it Works

The script analyzes Udemy's section duration data (e.g., "3 / 12 | 1hr 26min") to calculate:
- Total course runtime across all sections
- Proportional progress based on completed lectures
- Remaining time and percentage

## Screenshot

The enhanced progress appears as a purple badge below Udemy's existing progress indicator:
```
12h 45m total • 3h 20m left (73.2% remaining)
```

## Compatibility

- Works on `https://www.udemy.com/course/*/learn/*` pages
- Compatible with Udemy's current UI (2025)
- Auto-updates when navigating between lectures

## License

MIT License - see [LICENSE](LICENSE) file for details.