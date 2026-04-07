import { Locator, Page } from '@playwright/test';

export class PlaylistPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly trackList: Locator;
  readonly playlist: Locator;
  readonly playlistDuration: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByLabel('Search');
    this.trackList = page.locator('#tracklist');
    this.playlist = page.locator('#playlist');
    this.playlistDuration = page.locator('#playlist-duration');
  }

  async goto() {
    await this.page.goto('/');
  }

  async searchTrack(name: string) {
    await this.searchInput.fill(name);
  }

  async addTrack(trackName: string) {
    await this.trackList
      .locator('.MuiGrid-container')
      .filter({ hasText: trackName })
      .getByRole('button', { name: '+' })
      .click();
  }

  async getTrackDuration(trackName: string): Promise<string> {
    const duration = await this.trackList
      .locator('.MuiGrid-container')
      .filter({ hasText: trackName })
      .locator('.MuiGrid-grid-xs-2 p')
      .innerText();

    return duration.trim();
  }
}
