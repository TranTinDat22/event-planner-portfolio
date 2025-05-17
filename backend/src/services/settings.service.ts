import SettingModel from '@/models/settings.model';

/**
 * Service for managing application settings.
 */
export default class SettingsService {
  /**
   * Retrieves the latest settings document, or creates one if none exists.
   */
  static async getSettings() {
    let settings = await SettingModel.findOne().sort({ updatedAt: -1 });
    if (!settings) {
      settings = await SettingModel.create({});
    }
    return settings;
  }

  /**
   * Updates the maximum number of events a user can create.
   * @param value The new maximum number of events per user.
   */
  static async updateMaxEventsPerUser(value: number) {
    const settings = await this.getSettings();
    settings.maxEventsPerUser = value;
    settings.updatedAt = new Date();
    return await settings.save();
  }

  /**
   * Updates the maximum number of invitations allowed per event.
   * @param value The new maximum number of invitations per event.
   */
  static async updateMaxInvitationsPerEvent(value: number) {
    const settings = await this.getSettings();
    settings.maxInvitationsPerEvent = value;
    settings.updatedAt = new Date();
    return await settings.save();
  }

  /**
   * Sets whether public events are allowed.
   * @param value True to allow public events, false otherwise.
   */
  static async updateAllowPublicEvents(value: boolean) {
    const settings = await this.getSettings();
    settings.allowPublicEvents = value;
    settings.updatedAt = new Date();
    return await settings.save();
  }

  /**
   * Sets whether private events are allowed.
   * @param value True to allow private events, false otherwise.
   */
  static async updateAllowPrivateEvents(value: boolean) {
    const settings = await this.getSettings();
    settings.allowPrivateEvents = value;
    settings.updatedAt = new Date();
    return await settings.save();
  }

  /**
   * Disables a user account by adding the user ID to the disabled accounts list.
   * @param userId The ID of the user to disable.
   */
  static async disableAccount(userId: string) {
    const settings = await this.getSettings();
    if (!settings.disabledAccounts.includes(userId)) {
      settings.disabledAccounts.push(userId);
      settings.updatedAt = new Date();
      return await settings.save();
    }
    return settings;
  }

  /**
   * Enables a user account by removing the user ID from the disabled accounts list.
   * @param userId The ID of the user to enable.
   */
  static async enableAccount(userId: string) {
    const settings = await this.getSettings();
    settings.disabledAccounts = settings.disabledAccounts.filter(
      (id: string) => id !== userId
    );
    settings.updatedAt = new Date();
    return await settings.save();
  }

  /**
   * Checks if a user account is disabled.
   * @param userId The ID of the user to check.
   * @returns True if the account is disabled, false otherwise.
   */
  static async isAccountDisabled(userId: string): Promise<boolean> {
    const settings = await this.getSettings();
    return settings.disabledAccounts.includes(userId);
  }
}
