import { test, expect } from '@playwright/test';
import { PlaylistPage } from '../pages/PlaylistPage';
import { convertToSeconds } from '../utils/timeConverter';

const ALL_TRACKS = [
  'Summer Breeze',
  'Autumn Leaves',
  'Winter Winds',
  'Spring Dance',
  'Rainy Mood',
];

test.describe('Playlist App Functional Tests', () => {
  let playlistPage: PlaylistPage;

  test.beforeEach(async ({ page }) => {
    playlistPage = new PlaylistPage(page);
    await playlistPage.goto();
  });

  test('Search functionality filters tracks correctly', async () => {
    const targetTrack = 'Winter Winds';

    await playlistPage.searchTrack(targetTrack);

    await expect(playlistPage.trackList).toContainText(targetTrack);

    for (const track of ALL_TRACKS.filter((t) => t !== targetTrack)) {
      await expect(playlistPage.trackList).not.toContainText(track);
    }
  });

  test('Add track to playlist using plus button', async () => {
    const targetTrack = 'Summer Breeze';

    await playlistPage.addTrack(targetTrack);

    await expect(playlistPage.playlist).toContainText(targetTrack);
  });

  test('Verify total duration calculation in seconds', async () => {
    const tracksToAdd = ['Summer Breeze', 'Rainy Mood'];

    const durations = await Promise.all(
      tracksToAdd.map((track) => playlistPage.getTrackDuration(track)),
    );
    const expectedSeconds = durations.reduce(
      (sum, dur) => sum + convertToSeconds(dur),
      0,
    );

    for (const track of tracksToAdd) {
      await playlistPage.addTrack(track);
    }

    await expect(playlistPage.playlistDuration).toHaveText(
      expectedSeconds.toString(),
    );
  });
});
