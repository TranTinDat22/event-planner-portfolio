import SettingModel from '@/models/settings.model';

export default class SettingService {
  static async getSettings() {
    let setting = await SettingModel.findOne().sort({ updatedAt: -1 });
    if (!setting) {
      setting = await SettingModel.create({});
    }
    return setting;
  }

  static async updateMaxEventsPerUser(value: number) {
    const setting = await this.getSettings();
    setting.maxEventsPerUser = value;
    setting.updatedAt = new Date();
    return await setting.save();
  }

  static async updateMaxInvitationsPerEvent(value: number) {
    const setting = await this.getSettings();
    setting.maxInvitationsPerEvent = value;
    setting.updatedAt = new Date();
    return await setting.save();
  }

  static async updateAllowPublicEvents(value: boolean) {
    const setting = await this.getSettings();
    setting.allowPublicEvents = value;
    setting.updatedAt = new Date();
    return await setting.save();
  }

  static async updateAllowPrivateEvents(value: boolean) {
    const setting = await this.getSettings();
    setting.allowPrivateEvents = value;
    setting.updatedAt = new Date();
    return await setting.save();
  }

  static async disableAccount(userId: string) {
    const setting = await this.getSettings();
    if (!setting.disabledAccounts.includes(userId)) {
      setting.disabledAccounts.push(userId);
      setting.updatedAt = new Date();
      return await setting.save();
    }
    return setting;
  }

  static async enableAccount(userId: string) {
    const setting = await this.getSettings();
    setting.disabledAccounts = setting.disabledAccounts.filter(
      (id: string) => id !== userId
    );
    setting.updatedAt = new Date();
    return await setting.save();
  }

  static async isAccountDisabled(userId: string): Promise<boolean> {
    const setting = await this.getSettings();
    return setting.disabledAccounts.includes(userId);
  }
}
