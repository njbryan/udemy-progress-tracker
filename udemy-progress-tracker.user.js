// ==UserScript==
// @name         Udemy Progress Tracker
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Track Udemy course progress with total runtime, remaining time, and percentage watched
// @author       You
// @match        https://www.udemy.com/course/*/learn/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    function enhanceExistingProgress() {
        const progressBtn = document.querySelector('.progress--progress-btn--N9-ft');
        if (!progressBtn) return false;
        
        const progressLabel = progressBtn.querySelector('[data-purpose="progress-label"]');
        if (!progressLabel) return false;
        
        // Add our enhanced info
        if (!document.getElementById('enhanced-progress')) {
            const enhancedInfo = document.createElement('div');
            enhancedInfo.id = 'enhanced-progress';
            enhancedInfo.style.cssText = `
                font-size: 12px;
                color: #fff;
                background: rgba(164, 53, 240, 0.9);
                padding: 4px 8px;
                border-radius: 4px;
                margin-top: 4px;
                font-weight: 500;
                text-align: center;
            `;
            progressLabel.parentNode.appendChild(enhancedInfo);
        }
        
        return true;
    }

    function formatTime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        return `${hours}h ${minutes}m`;
    }

    function calculateProgress() {
        const sectionElements = document.querySelectorAll('[data-purpose="section-duration"]');
        
        let totalDuration = 0;
        let watchedDuration = 0;
        let totalLectures = 0;
        let completedLectures = 0;
        
        sectionElements.forEach(section => {
            const text = section.textContent;
            // Parse "3 / 12 | 1hr 26min" format
            const match = text.match(/(\d+)\s*\/\s*(\d+)\s*\|\s*(.+)/);
            
            if (match) {
                const completed = parseInt(match[1]);
                const total = parseInt(match[2]);
                const durationText = match[3];
                
                const sectionDuration = parseComplexDuration(durationText);
                
                totalLectures += total;
                completedLectures += completed;
                totalDuration += sectionDuration;
                
                // Calculate watched duration proportionally
                if (total > 0) {
                    watchedDuration += (completed / total) * sectionDuration;
                }
            }
        });

        return {
            totalDuration,
            watchedDuration,
            remainingDuration: totalDuration - watchedDuration,
            percentageWatched: totalDuration > 0 ? (watchedDuration / totalDuration) * 100 : 0,
            totalLectures,
            completedLectures,
            foundItems: sectionElements.length
        };
    }

    function parseDuration(durationText) {
        const match = durationText.match(/(\d+):(\d+)/);
        if (match) {
            return parseInt(match[1]) * 60 + parseInt(match[2]);
        }
        return 0;
    }
    
    function parseComplexDuration(durationText) {
        let totalSeconds = 0;
        
        // Parse "1hr 26min" format
        const hourMatch = durationText.match(/(\d+)hr/);
        const minMatch = durationText.match(/(\d+)min/);
        const secMatch = durationText.match(/(\d+)sec/);
        
        if (hourMatch) totalSeconds += parseInt(hourMatch[1]) * 3600;
        if (minMatch) totalSeconds += parseInt(minMatch[1]) * 60;
        if (secMatch) totalSeconds += parseInt(secMatch[1]);
        
        // Fallback to simple "5:30" format
        if (totalSeconds === 0) {
            totalSeconds = parseDuration(durationText);
        }
        
        return totalSeconds;
    }

    function updateTracker() {
        const enhancedInfo = document.getElementById('enhanced-progress');
        if (!enhancedInfo) return;

        const progress = calculateProgress();
        
        const percentRemaining = 100 - progress.percentageWatched;
        
        enhancedInfo.innerHTML = `
            ${formatTime(progress.totalDuration)} total • ${formatTime(progress.remainingDuration)} left (${percentRemaining.toFixed(1)}% remaining)
        `;
    }

    // Initialize
    function init() {
        const tryEnhance = () => {
            if (enhanceExistingProgress()) {
                updateTracker();
                setInterval(updateTracker, 5000);
                return true;
            }
            return false;
        };
        
        // Try immediately
        if (!tryEnhance()) {
            // Keep trying until we find the progress button
            const interval = setInterval(() => {
                if (tryEnhance()) {
                    clearInterval(interval);
                }
            }, 1000);
        }
        
        // Update on navigation changes
        const observer = new MutationObserver(() => {
            setTimeout(() => {
                if (!document.getElementById('enhanced-progress')) {
                    tryEnhance();
                }
                updateTracker();
            }, 1000);
        });
        
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // Start when page loads
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();