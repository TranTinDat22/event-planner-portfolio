import SettingModel from "@/models/setting.model";

export default class SettingService {
  static async getSettings() {
    let setting = await SettingModel.findOne();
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
}
