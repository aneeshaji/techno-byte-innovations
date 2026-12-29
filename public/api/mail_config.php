<?php
/**
 * Technobyte Innovations — Automated Lead Routing & Notification Engine
 * 
 * Features:
 *  1. Zero Lead Loss Vault (Automatic local JSON persistence with file locks)
 *  2. Primary Authenticated SMTP to enquiries@technobyteinnovations.in
 *  3. Backup Notification Email (e.g. personal Gmail for redundancy)
 *  4. Instant Telegram Bot Alerts (Instant mobile push with sound)
 *  5. Webhook Alerts (Slack, Discord, Zapier, WhatsApp Business Webhook)
 *  6. Instant Branded Customer Auto-Acknowledgment Email
 */

return [
    // ─── Primary Recipient ───
    'to_email' => 'enquiries@technobyteinnovations.in',
    'to_name'  => 'Technobyte Innovations Enquiries',

    // ─── Backup Notification Email (Optional Redundancy) ───
    // If provided, a copy of every lead is dispatched here as well so you never miss a client
    'backup_email' => '',  // e.g. 'aneeshaji@gmail.com'

    // ─── Sender Identity ───
    'from_email' => 'enquiries@technobyteinnovations.in',
    'from_name'  => 'Technobyte Innovations Website',

    // ─── Delivery Method ───
    'use_smtp' => true,

    // ─── SMTP Configuration ───
    'smtp' => [
        'host'       => 'mail.technobyteinnovations.in',
        'port'       => 465,
        'encryption' => 'ssl',
        'username'   => 'enquiries@technobyteinnovations.in',
        'password'   => 'Anee3434@1991',
        'timeout'    => 30,
    ],

    // ─── Zero Lead Loss Persistent Vault ───
    // Every lead is immediately appended to a protected local JSON vault before network dispatch
    'save_to_vault' => true,
    'vault_file'    => __DIR__ . '/leads_vault.json',

    // ─── Instant Telegram Bot Alerts (Optional — Zero Lag Mobile Push) ───
    // Create a bot via @BotFather in 1 minute, get your chat_id via @userinfobot
    'telegram_alert' => [
        'enabled'   => false,
        'bot_token' => '',  // e.g. '123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ'
        'chat_id'   => '',  // e.g. '987654321'
    ],

    // ─── Webhook Notification (Optional) ───
    // Posts a JSON payload to Slack / Discord / Zapier / Make / WhatsApp Webhook
    'webhook_alert' => [
        'enabled' => false,
        'url'     => '',  // e.g. 'https://hooks.slack.com/services/...' or Zapier webhook
    ],

    // ─── Customer Confirmation ───
    // Sends instant branded acknowledgment with unique Lead Reference ID to client
    'send_customer_confirmation' => true,

    // ─── Secret Admin Access Token ───
    // Use this to view or export vault leads at /api/contact.php?action=leads&token=YOUR_TOKEN
    'admin_token' => 'technobyte_secret_lead_vault_2026',

    // ─── Debug Logging ───
    'debug_logging' => true,
];
