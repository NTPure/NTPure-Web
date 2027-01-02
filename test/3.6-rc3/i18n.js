/* NTPure 3.6 Stage 1. Local English catalogue; no network, timers or dependencies. */
(() => {
  "use strict";
  const english = Object.freeze({
  "error.backup_contains_an_unreadable_or_oversized_image": "Backup contains an unreadable or oversized image.",
  "error.backup_exceeds_the_64_mib_safe_import_limit": "Backup exceeds the 64 MiB safe import limit.",
  "error.backup_exceeds_the_64_mib_safe_import_limit_remove_unused_themes_or_choose_pinned_pages_only": "Backup exceeds the 64 MiB safe import limit. Remove unused themes or choose pinned pages only.",
  "error.backup_is_already_running": "Backup is already running.",
  "error.backup_is_too_large_remove_unused_saved_themes_before_exporting": "Backup is too large. Remove unused saved themes before exporting.",
  "error.backup_is_too_large_to_restore_safely_remove_unused_saved_themes_before_exporting": "Backup is too large to restore safely. Remove unused saved themes before exporting.",
  "error.bookmark_access_is_unavailable": "Bookmark access is unavailable.",
  "error.bookmark_collection_is_too_large_to_preview_safely_nothing_was_imported": "Bookmark collection is too large to preview safely. Nothing was imported.",
  "error.bookmark_folder_nesting_exceeds_the_safe_preview_limit_nothing_was_imported": "Bookmark folder nesting exceeds the safe preview limit. Nothing was imported.",
  "error.bookmark_import_is_available_only_in_normal_ntpure_tabs": "Bookmark import is available only in normal NTPure tabs.",
  "error.bookmark_importing_is_not_supported": "Bookmark importing is not supported.",
  "error.bookmark_permission_or_browser_support_is_unavailable": "Bookmark permission or browser support is unavailable.",
  "error.browser_does_not_support_website_permission_requests": "Browser does not support website permission requests",
  "error.choose_a_standard_shortcut_destination": "Choose a Standard shortcut destination.",
  "error.choose_a_theme_and_enter_a_new_name": "Choose a theme and enter a new name.",
  "error.choose_a_theme_first": "Choose a theme first.",
  "error.choose_an_available_shortcut_group": "Choose an available shortcut group.",
  "error.choose_an_import_destination": "Choose an import destination.",
  "error.could_not_change_reading_position_memory": "Could not change reading-position memory",
  "error.could_not_complete_action": "Could not complete action",
  "error.could_not_delete_saved_pages": "Could not delete saved pages",
  "error.could_not_export_backup": "Could not export backup.",
  "error.could_not_open_page": "Could not open page",
  "error.could_not_open_the_shortcut_editor": "Could not open the shortcut editor.",
  "error.could_not_read_selected_photo": "Could not read selected photo.",
  "error.could_not_save": "Could not save",
  "error.enter_a_group_name_up_to_30_characters": "Enter a group name (up to 30 characters).",
  "error.enter_a_theme_name": "Enter a theme name.",
  "error.existing_shortcuts_could_not_be_read_safely_nothing_changed": "Existing shortcuts could not be read safely. Nothing changed.",
  "error.finish_editing_the_current_shortcut_first": "Finish editing the current shortcut first.",
  "error.icon_urls_must_use_https": "Icon URLs must use HTTPS.",
  "error.image_dimensions_are_too_large_for_safe_processing": "Image dimensions are too large for safe processing.",
  "error.image_is_too_large": "Image is too large",
  "error.image_unavailable": "Image unavailable",
  "error.invalid_bookmark_collection": "Invalid bookmark collection.",
  "error.invalid_icon_url_in_backup": "Invalid icon URL in backup.",
  "error.invalid_image_data": "Invalid image data.",
  "error.invalid_or_oversized_recall_backup": "Invalid or oversized Recall backup.",
  "error.invalid_recall_backup": "Invalid Recall backup.",
  "error.invalid_recall_backup_choice": "Invalid Recall backup choice.",
  "error.invalid_saved_theme_in_backup": "Invalid saved theme in backup.",
  "error.invalid_shortcut_address": "Invalid shortcut address.",
  "error.invalid_themes_in_backup": "Invalid themes in backup.",
  "error.invalid_uploaded_icon_in_backup": "Invalid uploaded icon in backup.",
  "error.invalid_url": "Invalid URL",
  "error.invalid_wallpaper_in_backup": "Invalid wallpaper in backup.",
  "error.maximum_number_of_groups_reached": "Maximum number of groups reached.",
  "error.no_empty_shortcut_slots_add_a_page_or_free_a_slot_first": "No empty shortcut slots. Add a page or free a slot first.",
  "error.no_wallpaper": "No wallpaper",
  "error.no_worker_response": "No worker response",
  "error.normal_browsing_context_could_not_be_verified": "Normal browsing context could not be verified.",
  "error.normal_preferences_are_unavailable": "Normal preferences are unavailable.",
  "error.normal_preferences_could_not_be_copied": "Normal preferences could not be copied.",
  "error.normal_preferences_could_not_be_read": "Normal preferences could not be read.",
  "error.normal_preferences_exceed_the_8_mib_private_copy_limit_nothing_was_copied": "Normal preferences exceed the 8 MiB private-copy limit. Nothing was copied.",
  "error.not_authorised": "Not authorised.",
  "error.not_authorised_dc76876a": "Not authorised",
  "error.not_enough_storage_for_wallpaper": "Not enough storage for wallpaper",
  "error.open_ntpure_and_try_saving_again": "Open NTPure and try saving again.",
  "error.open_ntpure_in_a_normal_tab_and_try_saving_again": "Open NTPure in a normal tab and try saving again.",
  "error.open_ntpure_in_a_normal_tab_then_return_to_this_private_tab": "Open NTPure in a normal tab, then return to this private tab.",
  "error.page_opened_but_reading_position_memory_could_not_be_restored": "Page opened, but reading-position memory could not be restored.",
  "error.permission_unavailable": "Permission unavailable",
  "error.preference_copy_already_in_progress": "Preference copy already in progress.",
  "error.private_browsing_preferences_are_read_only": "Private browsing preferences are read-only.",
  "error.private_preference_synchronisation_is_unavailable": "Private preference synchronisation is unavailable.",
  "error.private_preferences_are_read_only": "Private preferences are read-only.",
  "error.recall_backup_failed": "Recall backup failed.",
  "error.recall_backup_is_too_large_remove_unused_pages_or_choose_pinned_pages_only": "Recall backup is too large. Remove unused pages or choose pinned pages only.",
  "error.recall_backup_is_unavailable": "Recall backup is unavailable.",
  "error.recall_is_off": "Recall is off.",
  "error.recall_is_off_enable_it_before_exporting": "Recall is off. Enable it before exporting.",
  "error.recall_storage_is_full_existing_pages_were_kept_free_space_to_optimise_reading_positions": "Recall storage is full. Existing pages were kept. Free space to optimise reading positions.",
  "error.recall_storage_is_full_free_some_saved_pages_and_try_again": "Recall storage is full. Free some saved pages and try again.",
  "error.recall_storage_is_full_remove_saved_pages_to_make_space_existing_pins_have_not_been_removed": "Recall storage is full. Remove saved pages to make space. Existing pins have not been removed.",
  "error.recall_storage_was_full_older_unpinned_pages_were_removed_pinned_pages_were_kept": "Recall storage was full. Older unpinned pages were removed; pinned pages were kept.",
  "error.restore_failed": "Restore failed.",
  "error.resume_is_unavailable": "Resume is unavailable",
  "error.settings_are_busy_please_try_again": "Settings are busy. Please try again.",
  "error.settings_are_busy_try_again": "Settings are busy. Try again.",
  "error.sharing_and_clipboard_access_are_unavailable": "Sharing and clipboard access are unavailable.",
  "error.shortcuts_changed_in_another_tab_reopen_the_editor": "Shortcuts changed in another tab. Reopen the editor.",
  "error.shortcuts_changed_review_the_selection_again": "Shortcuts changed. Review the selection again.",
  "error.shortcuts_changed_since_import_undo_is_unavailable_to_protect_your_other_edits": "Shortcuts changed since import. Undo is unavailable to protect your other edits.",
  "error.storage_update_failed_and_rollback_was_incomplete_restore_your_saved_backup_when_storage_is_available": "Storage update failed and rollback was incomplete. Restore your saved backup when storage is available.",
  "error.storage_update_failed_previous_settings_restored_free_browser_storage_and_try_again": "Storage update failed. Previous settings restored. Free browser storage and try again.",
  "error.that_name_is_already_in_use": "That name is already in use.",
  "error.the_backup_contains_an_invalid_shortcut": "The backup contains an invalid shortcut.",
  "error.the_backup_contains_an_invalid_website_address": "The backup contains an invalid website address.",
  "error.the_website_did_not_respond_check_your_settings_before_retrying": "The website did not respond. Check your settings before retrying.",
  "error.theme_operation_cancelled": "Theme operation cancelled.",
  "error.theme_restore_failed_and_settings_rollback_could_not_be_completed": "Theme restore failed and settings rollback could not be completed.",
  "error.theme_restore_failed_previous_configuration_restored": "Theme restore failed. Previous configuration restored.",
  "error.this_backup_includes_recall_open_ntpure_with_a_compatible_extension_in_a_normal_tab_to_restore_it": "This backup includes Recall. Open NTPure with a compatible extension in a normal tab to restore it.",
  "error.this_is_not_a_valid_ntpure_backup": "This is not a valid NTPure backup.",
  "error.this_is_not_a_valid_ntpure_or_ntp_am_backup": "This is not a valid NTPure or NTP-Am backup.",
  "error.this_page_is_no_longer_saved": "This page is no longer saved",
  "error.this_page_is_no_longer_saved_185f0a18": "This page is no longer saved.",
  "error.unable_to_save_theme": "Unable to save theme.",
  "error.unsupported_or_unreadable_image_header": "Unsupported or unreadable image header.",
  "error.wallpaper_cannot_be_mirrored_safely_normal_settings_are_unchanged": "Wallpaper cannot be mirrored safely. Normal settings are unchanged.",
  "error.wallpaper_changed_in_another_tab_cancel_and_reopen_adjustment": "Wallpaper changed in another tab. Cancel and reopen adjustment.",
  "error.wallpaper_unavailable": "Wallpaper unavailable",
  "error.website_access_was_not_granted": "Website access was not granted",
  "error.website_backup_failed": "Website backup failed.",
  "error.your_browser_could_not_read_bookmarks": "Your browser could not read bookmarks.",
  "error.your_browser_does_not_support_private_preference_synchronisation": "Your browser does not support private preference synchronisation.",
  "ui.0_selected": "0 selected",
  "ui.12_px": "12 px",
  "ui.1_row": "1 row",
  "ui.2_rows": "2 rows",
  "ui.3_rows": "3 rows",
  "ui.48_px": "48 px",
  "ui.4_columns": "4 columns",
  "ui.5_columns": "5 columns",
  "ui.6_columns": "6 columns",
  "ui.add": "Add",
  "ui.add_group": "Add group",
  "ui.add_shortcut": "Add shortcut",
  "ui.add_shortcut_to_group": "Add shortcut to {group}",
  "ui.add_to_grid": "Add to grid",
  "ui.adjust_wallpaper": "Adjust wallpaper",
  "ui.all_ntpure_menus_are_disabled_in_incognito_mode": "All NTPure menus are disabled in incognito mode.",
  "ui.all_recall_data": "All Recall data",
  "ui.all_shortcut_slots_are_full": "All shortcut slots are full.",
  "ui.all_visible_shortcut_slots_are_full": "All visible shortcut slots are full.",
  "ui.amoled_black": "AMOLED black",
  "ui.apply": "Apply",
  "ui.automatic": "Automatic",
  "ui.automatic_tile_background": "Automatic tile background",
  "ui.background": "Background",
  "ui.background_colour": "Background colour",
  "ui.background_saved": "Background saved.",
  "ui.backup_entries_skipped": "{count} entries skipped.",
  "ui.backup_exported_keep_it_somewhere_safe": "Backup exported. Keep it somewhere safe.",
  "ui.backup_exported_with_recall_keep_it_private": "Backup exported with Recall. Keep it private.",
  "ui.backup_failed": "Backup failed.",
  "ui.backup_history_limit": "{count} older recent pages exceeded the history limit.",
  "ui.backup_partial_restore": "Settings restored, but Recall was not restored: {error}",
  "ui.backup_recall_enable": "Recall will be enabled.",
  "ui.backup_recall_merge": "{count} saved Recall pages will be merged with existing pages. Existing pins are kept.",
  "ui.backup_recall_positions": "Enable reading-position memory separately to resume positions.",
  "ui.backup_recall_restored": "Backup restored. {count} eligible Recall pages merged.",
  "ui.backup_restore": "Backup & restore",
  "ui.backup_restored_successfully": "Backup restored successfully.",
  "ui.backup_skip_count": "{count} ineligible or expired entries will be skipped.",
  "ui.bookmark_access_was_not_granted_nothing_changed": "Bookmark access was not granted. Nothing changed.",
  "ui.bookmark_destination_count": "{name} ({count})",
  "ui.bookmark_destination_group": "Group: {name}",
  "ui.bookmark_destination_page": "Shortcut page {page}",
  "ui.bookmark_destinations": "Destinations: {destinations}.",
  "ui.bookmark_import_failed_nothing_was_imported": "Bookmark import failed. Nothing was imported.",
  "ui.bookmark_import_is_unavailable_close_and_reopen_this_section_to_retry": "Bookmark import is unavailable. Close and reopen this section to retry.",
  "ui.bookmark_import_summary": "{added} of {total} imported; {duplicate} duplicates, {unsupported} unsupported, {capacity} beyond capacity. Remaining slots: {slots}.",
  "ui.bookmark_pages_increase": "Shortcut pages will increase to {pages}.",
  "ui.bookmark_pages_increased": "Shortcut pages increased to {pages}.",
  "ui.bookmark_preview_summary": "{added} of {total} can be imported; {duplicate} duplicates, {unsupported} unsupported, {capacity} beyond capacity. Available slots: {slots}.",
  "ui.bookmark_selection_count": "{count} selected of {total}",
  "ui.bottom": "Bottom",
  "ui.browser_bookmark_selection": "Browser bookmark selection",
  "ui.browser_bookmarks_and_folders": "Browser bookmarks and folders",
  "ui.browser_history_is_kept": "Browser history is kept.",
  "ui.cancel": "Cancel",
  "ui.change_image": "Change image",
  "ui.changes_could_not_be_saved_storage_may_be_full": "Changes could not be saved. Storage may be full.",
  "ui.choose_a_group": "Choose a group",
  "ui.choose_a_jpg_png_or_webp_image": "Choose a JPG, PNG or WebP image.",
  "ui.choose_a_png_jpg_or_webp_smaller_than_5_mb": "Choose a PNG, JPG or WebP smaller than 5 MB.",
  "ui.choose_a_saved_theme": "Choose a saved theme",
  "ui.choose_an_image_or_switch_to_website_favicon": "Choose an image or switch to Website favicon.",
  "ui.choose_an_image_png_jpg_or_webp": "Choose an image (PNG, JPG or WebP)",
  "ui.choose_an_image_smaller_than_24_mb": "Choose an image smaller than 24 MB.",
  "ui.choose_option": "Choose option",
  "ui.clock_and_date": "Clock and date",
  "ui.clock_size": "Clock size",
  "ui.close": "Close",
  "ui.close_dashboard": "Close dashboard",
  "ui.close_settings": "Close settings",
  "ui.colour": "Colour",
  "ui.colour_size": "Colour & size",
  "ui.confirm_removal": "Confirm removal",
  "ui.could_not_change_recall_please_try_again": "Could not change Recall. Please try again.",
  "ui.could_not_complete_action": "Could not complete action.",
  "ui.could_not_open_this_page": "Could not open this page.",
  "ui.could_not_open_this_view_please_try_again": "Could not open this view. Please try again.",
  "ui.could_not_read_that_backup_file": "Could not read that backup file.",
  "ui.could_not_remove_page": "Could not remove page.",
  "ui.could_not_remove_pages": "Could not remove pages.",
  "ui.could_not_save_quick_access_please_try_again": "Could not save Quick Access. Please try again.",
  "ui.could_not_save_the_new_tab_page_please_try_again": "Could not save the new tab page. Please try again.",
  "ui.could_not_save_this_move_storage_may_be_full": "Could not save this move. Storage may be full.",
  "ui.create_folder": "Create folder",
  "ui.create_named_sections_hold_a_shortcut_to_edit_its_group_all_saved_shortcuts": "Create named sections. Hold a shortcut to edit its group. All saved shortcuts are visible, including those on other pages.",
  "ui.create_new_group": "Create new group",
  "ui.current_shortcuts_appearance_and_saved_themes_will_be_replaced": "Current shortcuts, appearance and saved themes will be replaced.",
  "ui.current_shortcuts_appearance_and_wallpaper_will_be_replaced_saved_themes_will_be_kept": "Current shortcuts, appearance and wallpaper will be replaced; saved themes will be kept.",
  "ui.custom_image": "Custom image",
  "ui.custom_tile_colour": "Custom tile colour",
  "ui.custom_url": "Custom URL",
  "ui.dark": "Dark",
  "ui.delete": "Delete",
  "ui.delete_all": "Delete all",
  "ui.delete_folder": "Delete folder",
  "ui.delete_folder_28b46292": "Delete folder?",
  "ui.delete_unpinned_from": "Delete all unpinned pages from {site}",
  "ui.deselect_all": "Deselect all",
  "ui.display_names_beneath_icons": "Display names beneath icons",
  "ui.display_preference_saved": "Display preference saved.",
  "ui.dissolve_folder": "Dissolve folder",
  "ui.done": "Done",
  "ui.drag_to_resize_or_swipe_down_to_dismiss": "Drag to resize or swipe down to dismiss",
  "ui.drag_to_resize_swipe_down_to_dismiss_tap_to_restore_automatic_height_or_red": "Drag to resize, swipe down to dismiss; tap to restore automatic height or reduce",
  "ui.drop_on_another_groups": "Drop on another group’s +",
  "ui.drop_to_swap_hold_to_group": "Drop to swap · Hold to group",
  "ui.duplicate_shortcut": "Duplicate shortcut",
  "ui.edit_shortcut": "Edit shortcut",
  "ui.enable_ntpure_recall": "Enable NTPure-Recall",
  "ui.enable_recall_first": "Enable Recall first.",
  "ui.enter_a_folder_name": "Enter a folder name.",
  "ui.enter_a_name_and_valid_website_url": "Enter a name and valid website URL.",
  "ui.enter_a_valid_http_or_https_website_address_without_login_credentials": "Enter a valid HTTP or HTTPS website address without login credentials.",
  "ui.enter_folder_name": "Enter folder name",
  "ui.enter_name": "Enter name",
  "ui.enter_url": "Enter URL",
  "ui.existing_icon_url": "Existing icon URL",
  "ui.export": "Export",
  "ui.extension_update_available": "Extension update available",
  "ui.extension_update_crx": "Download CRX",
  "ui.extension_update_dismiss": "Dismiss",
  "ui.extension_update_legacy_help": "Use your original installation source. Open Backup & restore to verify the extension identity and show official update links.",
  "ui.extension_update_store": "Web Store",
  "ui.extension_update_versions": "Installed: {installed} · Available: {available}",
  "ui.extension_version_label": "Extension {version}",
  "ui.fewer_rows_hide_extra_shortcuts_without_deleting_them": "Fewer rows hide extra shortcuts without deleting them.",
  "ui.fit": "Fit",
  "ui.floating_icons": "Floating icons",
  "ui.folder": "Folder",
  "ui.folder_changed_reopen_the_editor": "Folder changed. Reopen the editor.",
  "ui.folder_dissolve_space": "Free {count} more grid slot(s) to dissolve this folder. No shortcuts have been changed.",
  "ui.folder_move_space": "Free {count} more grid slot(s). No shortcuts have been moved.",
  "ui.folder_name": "Folder name",
  "ui.folder_remove_confirm": "Remove “{name}” and {count} contained shortcut(s)? Original browser bookmarks are unchanged.",
  "ui.full_tiles": "Full Tiles",
  "ui.general": "General",
  "ui.general_default_group": "General (default group)",
  "ui.grid_columns": "Grid columns",
  "ui.grid_layout_changed_reopen_the_editor_to_continue": "Grid layout changed. Reopen the editor to continue.",
  "ui.grid_rows": "Grid rows",
  "ui.group_move_down": "Move {name} down",
  "ui.group_move_up": "Move {name} up",
  "ui.group_name": "Group name",
  "ui.group_name_accessible": "Name of {name}",
  "ui.grouped_shortcuts": "Grouped shortcuts",
  "ui.higher": "Higher",
  "ui.hold_a_shortcut_to_edit_it_to_move_shortcuts_or_create_folders_choose_organ": "Hold a shortcut to edit it. To move shortcuts or create folders, choose Organise Shortcuts.",
  "ui.hold_drag_to_rearrange": "Hold & drag to rearrange",
  "ui.horizontal_spacing": "Horizontal spacing",
  "ui.icon_appearance": "Icon appearance",
  "ui.icon_preview": "Icon preview",
  "ui.icon_size": "Icon size",
  "ui.icon_style": "Icon style",
  "ui.if_it_does_not_open_automatically_use_the_link_below": "If it does not open automatically, use the link below.",
  "ui.images_are_resized_locally_to_96_96_pixels_for_storage_and_backups": "Images are resized locally to 96 × 96 pixels for storage and backups.",
  "ui.import_bookmarks": "Import bookmarks",
  "ui.import_browser_bookmarks": "Import browser bookmarks",
  "ui.import_selected": "Import selected",
  "ui.import_to_group": "Import to group",
  "ui.include_recall": "Include Recall",
  "ui.includes_saved_reading_positions_keep_this_backup_private": "Includes saved reading positions. Keep this backup private.",
  "ui.item_actions": "Actions for {name}",
  "ui.item_type": "Item type",
  "ui.language": "Language",
  "ui.language_automatic": "Automatic (browser language)",
  "ui.larger_icons_are_limited_by_available_grid_width": "Larger icons are limited by available grid width.",
  "ui.latest_import_undone_original_browser_bookmarks_are_unchanged": "Latest import undone. Original browser bookmarks are unchanged.",
  "ui.layout_style": "Layout style",
  "ui.light": "Light",
  "ui.link_copied_to_clipboard": "Link copied to clipboard.",
  "ui.manage_folder": "Manage folder",
  "ui.menu_appearance": "Menu appearance",
  "ui.menu_shortcut_icon": "Menu shortcut icon",
  "ui.menu_shortcut_icon_colour": "Menu shortcut icon colour",
  "ui.menu_shortcut_icon_hex_colour": "Menu shortcut icon HEX colour",
  "ui.menu_shortcut_icon_size": "Menu shortcut icon size",
  "ui.most_recent_first": "Most recent first",
  "ui.move_a_shortcut_from_this_page": "Move a shortcut from this page",
  "ui.move_into_folder": "Move into folder",
  "ui.move_out": "Move out",
  "ui.name": "Name",
  "ui.new_group_name": "New group name",
  "ui.new_shortcut_name": "New shortcut name",
  "ui.new_tab_page_saved": "New tab page saved.",
  "ui.new_tab_page_url": "New Tab Page URL",
  "ui.no_available_shortcut_slots_free_a_slot_before_duplicating": "No available shortcut slots. Free a slot before duplicating.",
  "ui.no_image_selected": "No image selected.",
  "ui.no_matching_bookmarks": "No matching bookmarks.",
  "ui.ntpure_backup_restore": "NTPure backup & restore",
  "ui.ntpure_dashboard": "NTPure dashboard",
  "ui.ntpure_menu": "NTPure menu",
  "ui.ntpure_menus_are_unavailable_because_normal_browsing_cannot_be_verified": "NTPure menus are unavailable because normal browsing cannot be verified.",
  "ui.ntpure_recall": "NTPure Recall",
  "ui.ntpure_settings": "NTPure settings",
  "ui.ntpure_settings_e80651c6": "NTPure Settings",
  "ui.ntpure_views": "NTPure views",
  "ui.open_a_page_on_a_website_to_start_building_your_recall_list": "Open a page on a website to start building your Recall list.",
  "ui.open_new_tab_page": "Open new tab page",
  "ui.open_ntpure": "Open NTPure",
  "ui.open_ntpure_menu": "Open NTPure menu",
  "ui.open_ntpure_settings": "Open NTPure Settings",
  "ui.open_recall": "Open Recall",
  "ui.open_recall_directly": "Open Recall directly",
  "ui.open_settings": "Open settings",
  "ui.open_settings_from_the_new_tab_page_to_organise_shortcuts": "Open Settings from the New Tab Page to organise shortcuts.",
  "ui.open_settings_from_your_new_tab_page_to_adjust_wallpaper": "Open settings from your New Tab page to adjust wallpaper.",
  "ui.open_settings_from_your_new_tab_page_to_preview_and_save_wallpaper": "Open settings from your New Tab page to preview and save wallpaper.",
  "ui.opening_recall": "Opening Recall…",
  "ui.opening_your_new_tab_page": "Opening your new tab page…",
  "ui.optional_website_access_to_save_reading_position_and_selected_product_colou": "Optional website access to save reading position and selected product colour/size. No article text is collected.",
  "ui.organise_shortcuts": "Organise Shortcuts",
  "ui.original_browser_bookmarks_are_unchanged": "Original browser bookmarks are unchanged.",
  "ui.picker_accessible_label": "{label}: {value}",
  "ui.pin": "Pin",
  "ui.pinch_to_zoom_drag_to_move": "Pinch to zoom · Drag to move",
  "ui.pinned": "Pinned",
  "ui.pinned_first_most_recent": "Pinned first · most recent",
  "ui.pinned_pages_only": "Pinned pages only",
  "ui.please_enter_a_name": "Please enter a name.",
  "ui.please_enter_a_valid_website_url": "Please enter a valid website URL.",
  "ui.preview": "Preview",
  "ui.previewing_wallpaper": "Previewing wallpaper…",
  "ui.quick_access": "Quick Access",
  "ui.quick_access_behaviour": "Quick Access behaviour",
  "ui.raised": "Raised",
  "ui.read_bookmarks_from_your_browser_original_bookmarks_remain_unchanged": "Read bookmarks from your browser. Original bookmarks remain unchanged.",
  "ui.read_browser_bookmarks": "Read browser bookmarks",
  "ui.reading_original_photo_without_canvas": "Reading original photo without canvas…",
  "ui.reading_position_memory_unavailable": "Reading-position memory unavailable",
  "ui.reading_position_saved": "Reading position saved",
  "ui.recall_actions_for": "Actions for {description}",
  "ui.recall_backup_scope": "Recall backup scope",
  "ui.recall_backup_selection": "Recall backup selection",
  "ui.recall_category_article": "Article",
  "ui.recall_category_document": "Document",
  "ui.recall_category_post": "Post",
  "ui.recall_category_product": "Product",
  "ui.recall_category_video": "Video",
  "ui.recall_conversation": "Conversation",
  "ui.recall_could_not_load_switch_tabs_and_try_again": "Recall could not load. Switch tabs and try again.",
  "ui.recall_could_not_open_tap_n_to_try_again": "Recall could not open. Tap N to try again.",
  "ui.recall_delete_group_confirmation": "Delete {count} saved pages from {site}? Pinned pages and browser history are kept.",
  "ui.recall_facebook_post": "Facebook post",
  "ui.recall_group_aria": "{name}, {count} pages",
  "ui.recall_inbox": "Inbox",
  "ui.recall_is_off_enable_it_in_ntpure_settings_to_return_to_recently_visited_pa": "Recall is off. Enable it in NTPure Settings to return to recently visited pages.",
  "ui.recall_issue": "Issue #{id}",
  "ui.recall_last_visited_page": "Last visited page",
  "ui.recall_pages_count": "{count} pages",
  "ui.recall_product": "Product {id}",
  "ui.recall_pull_request": "Pull request #{id}",
  "ui.recall_query_draw": "Draw {number}",
  "ui.recall_query_page": "Page {number}",
  "ui.recall_query_year": "Year {number}",
  "ui.recall_reading_position_quick_access": "Recall, reading position & Quick Access",
  "ui.recall_reel": "Reel",
  "ui.recall_resume": "Resume {name}: {description}",
  "ui.recall_resume_position": "Resume {name}: {description} (reading position saved)",
  "ui.recall_saved_page_ordinal": "Saved page {ordinal}",
  "ui.recall_selected_variant": "Selected variant",
  "ui.recall_settings": "Recall settings",
  "ui.recall_settings_could_not_load_close_and_reopen_this_section_to_retry": "Recall settings could not load. Close and reopen this section to retry.",
  "ui.recall_shared_reel": "Shared reel",
  "ui.recall_shared_video": "Shared video",
  "ui.recall_size": "Size {size}",
  "ui.recall_subreddit_discussion": "r/{subreddit} discussion",
  "ui.recall_variant": "Variant {variant}",
  "ui.reduce_visual_effects": "Reduce visual effects",
  "ui.refresh_icon": "Refresh icon",
  "ui.release_to_add_to_folder": "Release to add to folder",
  "ui.release_to_create_folder": "Release to create folder",
  "ui.release_to_move": "Release to move",
  "ui.release_to_swap": "Release to swap",
  "ui.remember_reading_position": "Remember reading position",
  "ui.remember_up_to_200_recently_visited_non_home_pages_for_14_days_including_th": "Remember up to 200 recently visited non-home pages for 14 days, including their addresses and titles. Pinned pages remain until unpinned, removed, excluded for privacy or Recall data is cleared; they do not count towards the 200-page history limit. Storage capacity is finite; turning Recall off clears saved pages.",
  "ui.remove": "Remove",
  "ui.remove_from_recall": "Remove from Recall",
  "ui.remove_group": "Remove group?",
  "ui.remove_group_accessible": "Remove group {name}",
  "ui.remove_group_confirmation": "Remove {name}? Its shortcuts will remain in General.",
  "ui.remove_selected": "Remove selected",
  "ui.remove_shortcut": "Remove shortcut?",
  "ui.remove_shortcuts_count": "Remove {count} shortcuts?",
  "ui.remove_this_page_from_recall": "Remove this page from Recall?",
  "ui.rename": "Rename",
  "ui.replace": "Replace",
  "ui.replace_this_theme": "Replace this theme?",
  "ui.reset": "Reset",
  "ui.restore": "Restore",
  "ui.restore_backup": "Restore backup?",
  "ui.restore_cancelled": "Restore cancelled.",
  "ui.restore_keep_themes": "Your current shortcuts, preferences and wallpaper will be replaced. Existing saved themes will be kept.",
  "ui.restore_this_ntpure_backup": "Restore this NTPure backup?",
  "ui.restore_with_themes": "Your current shortcuts, preferences and wallpaper will be replaced. Your saved themes will also be replaced.",
  "ui.rim_colour": "Rim colour",
  "ui.rim_hex_colour": "Rim HEX colour",
  "ui.rows_columns_position": "Rows, columns & position",
  "ui.save": "Save",
  "ui.save_as_shortcut": "Save as shortcut",
  "ui.save_current": "Save current",
  "ui.save_grids_icons_wallpaper_styles": "Save grids, icons & wallpaper styles",
  "ui.save_name": "Save name",
  "ui.save_or_restore_your_configuration": "Save or restore your configuration",
  "ui.saved_theme": "Saved theme",
  "ui.search_bookmarks": "Search bookmarks",
  "ui.select": "Select",
  "ui.select_all": "Select all",
  "ui.select_all_in_folder": "Select all in {name}",
  "ui.select_item": "Select {name}",
  "ui.selection_count": "{count} selected",
  "ui.settings": "Settings",
  "ui.settings_could_not_load_tap_settings_to_retry": "Settings could not load. Tap Settings to retry.",
  "ui.settings_pages": "Settings pages",
  "ui.settings_shortcuts_and_recall_remain_on_ntpure_app": "Settings, Shortcuts and Recall remain on NTPure.app.",
  "ui.share": "Share",
  "ui.shortcut": "Shortcut",
  "ui.shortcut_grid_layout": "Shortcut Grid Layout",
  "ui.shortcut_group": "Shortcut group",
  "ui.shortcut_icon": "Shortcut icon",
  "ui.shortcut_page_number": "Page {number}",
  "ui.shortcut_pages": "Shortcut pages",
  "ui.shortcuts": "Shortcuts",
  "ui.shortcuts_changed_in_another_tab_reopen_the_editor_to_continue": "Shortcuts changed in another tab. Reopen the editor to continue.",
  "ui.show_menu": "Show menu",
  "ui.show_more_count": "Show more ({count})",
  "ui.show_more_folders": "Show more folders ({count})",
  "ui.show_shortcut_labels": "Show shortcut labels",
  "ui.smoke_intensity": "Smoke intensity",
  "ui.smoked_crystal": "Smoked Crystal",
  "ui.solid_backdrops_flat_controls_and_reduced_motion": "Solid backdrops, flat controls and reduced motion",
  "ui.standard_grid": "Standard grid",
  "ui.system": "System",
  "ui.theme_applied": "Theme applied.",
  "ui.theme_delete_confirm": "Delete theme “{name}”?",
  "ui.theme_deleted": "Theme deleted.",
  "ui.theme_name": "Theme name",
  "ui.theme_renamed": "Theme renamed.",
  "ui.theme_saved": "Theme saved.",
  "ui.theme_storage_is_unavailable_in_this_browser": "Theme storage is unavailable in this browser.",
  "ui.themes": "Themes",
  "ui.this_image_could_not_be_processed": "This image could not be processed.",
  "ui.title_url_or_folder": "Title, URL or folder",
  "ui.unable_to_adjust_wallpaper": "Unable to adjust wallpaper.",
  "ui.unable_to_export_backup": "Unable to export backup.",
  "ui.unable_to_preview_this_wallpaper": "Unable to preview this wallpaper.",
  "ui.unable_to_read_this_photo": "Unable to read this photo.",
  "ui.unable_to_remove_shortcut": "Unable to remove shortcut.",
  "ui.unable_to_save_folder": "Unable to save folder.",
  "ui.unable_to_save_menu_appearance": "Unable to save menu appearance.",
  "ui.unable_to_save_preference_free_browser_storage_and_try_again": "Unable to save preference. Free browser storage and try again.",
  "ui.unable_to_save_shortcut": "Unable to save shortcut.",
  "ui.unable_to_save_shortcut_storage_may_be_full": "Unable to save shortcut. Storage may be full.",
  "ui.unable_to_save_visual_effects_preference": "Unable to save visual effects preference.",
  "ui.unable_to_save_wallpaper_adjustment": "Unable to save wallpaper adjustment.",
  "ui.unable_to_set_amoled_black": "Unable to set AMOLED black.",
  "ui.undo_latest_import": "Undo latest import",
  "ui.unpin": "Unpin",
  "ui.upload_image": "Upload image",
  "ui.upload_wallpaper": "Upload wallpaper",
  "ui.used_with_full_tiles": "Used with Full Tiles.",
  "ui.version_3_6": "Version 3.6",
  "ui.version_label": "Version {version}",
  "ui.vertical_position": "Vertical position",
  "ui.vertical_spacing": "Vertical spacing",
  "ui.view_extension_details": "View extension details",
  "ui.wallpaper_change_cancelled": "Wallpaper change cancelled.",
  "ui.wallpaper_colour": "Wallpaper & colour",
  "ui.wallpaper_dimming": "Wallpaper dimming",
  "ui.wallpaper_saved": "Wallpaper saved.",
  "ui.wallpaper_upload_failed": "Upload failed: {error}",
  "ui.website_address": "Website address",
  "ui.website_favicon": "Website favicon",
  "ui.website_icon_unavailable": "Website icon unavailable",
  "ui.website_url": "Website URL",
  "ui.zoom": "Zoom"
});
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const errorKeys = ["error.backup_contains_an_unreadable_or_oversized_image", "error.backup_exceeds_the_64_mib_safe_import_limit", "error.backup_exceeds_the_64_mib_safe_import_limit_remove_unused_themes_or_choose_pinned_pages_only", "error.backup_is_already_running", "error.backup_is_too_large_remove_unused_saved_themes_before_exporting", "error.backup_is_too_large_to_restore_safely_remove_unused_saved_themes_before_exporting", "error.bookmark_access_is_unavailable", "error.bookmark_collection_is_too_large_to_preview_safely_nothing_was_imported", "error.bookmark_folder_nesting_exceeds_the_safe_preview_limit_nothing_was_imported", "error.bookmark_import_is_available_only_in_normal_ntpure_tabs", "error.bookmark_importing_is_not_supported", "error.bookmark_permission_or_browser_support_is_unavailable", "error.browser_does_not_support_website_permission_requests", "error.choose_a_standard_shortcut_destination", "error.choose_a_theme_and_enter_a_new_name", "error.choose_a_theme_first", "error.choose_an_available_shortcut_group", "error.choose_an_import_destination", "error.could_not_change_reading_position_memory", "error.could_not_complete_action", "error.could_not_delete_saved_pages", "error.could_not_export_backup", "error.could_not_open_page", "error.could_not_open_the_shortcut_editor", "error.could_not_read_selected_photo", "error.could_not_save", "error.enter_a_group_name_up_to_30_characters", "error.enter_a_theme_name", "error.existing_shortcuts_could_not_be_read_safely_nothing_changed", "error.finish_editing_the_current_shortcut_first", "error.icon_urls_must_use_https", "error.image_dimensions_are_too_large_for_safe_processing", "error.image_is_too_large", "error.image_unavailable", "error.invalid_bookmark_collection", "error.invalid_icon_url_in_backup", "error.invalid_image_data", "error.invalid_or_oversized_recall_backup", "error.invalid_recall_backup", "error.invalid_recall_backup_choice", "error.invalid_saved_theme_in_backup", "error.invalid_shortcut_address", "error.invalid_themes_in_backup", "error.invalid_uploaded_icon_in_backup", "error.invalid_url", "error.invalid_wallpaper_in_backup", "error.maximum_number_of_groups_reached", "error.no_empty_shortcut_slots_add_a_page_or_free_a_slot_first", "error.no_wallpaper", "error.no_worker_response", "error.normal_browsing_context_could_not_be_verified", "error.normal_preferences_are_unavailable", "error.normal_preferences_could_not_be_copied", "error.normal_preferences_could_not_be_read", "error.normal_preferences_exceed_the_8_mib_private_copy_limit_nothing_was_copied", "error.not_authorised", "error.not_authorised_dc76876a", "error.not_enough_storage_for_wallpaper", "error.open_ntpure_and_try_saving_again", "error.open_ntpure_in_a_normal_tab_and_try_saving_again", "error.open_ntpure_in_a_normal_tab_then_return_to_this_private_tab", "error.page_opened_but_reading_position_memory_could_not_be_restored", "error.permission_unavailable", "error.preference_copy_already_in_progress", "error.private_browsing_preferences_are_read_only", "error.private_preference_synchronisation_is_unavailable", "error.private_preferences_are_read_only", "error.recall_backup_failed", "error.recall_backup_is_too_large_remove_unused_pages_or_choose_pinned_pages_only", "error.recall_backup_is_unavailable", "error.recall_is_off", "error.recall_is_off_enable_it_before_exporting", "error.recall_storage_is_full_existing_pages_were_kept_free_space_to_optimise_reading_positions", "error.recall_storage_is_full_free_some_saved_pages_and_try_again", "error.recall_storage_is_full_remove_saved_pages_to_make_space_existing_pins_have_not_been_removed", "error.recall_storage_was_full_older_unpinned_pages_were_removed_pinned_pages_were_kept", "error.restore_failed", "error.resume_is_unavailable", "error.settings_are_busy_please_try_again", "error.settings_are_busy_try_again", "error.sharing_and_clipboard_access_are_unavailable", "error.shortcuts_changed_in_another_tab_reopen_the_editor", "error.shortcuts_changed_review_the_selection_again", "error.shortcuts_changed_since_import_undo_is_unavailable_to_protect_your_other_edits", "error.storage_update_failed_and_rollback_was_incomplete_restore_your_saved_backup_when_storage_is_available", "error.storage_update_failed_previous_settings_restored_free_browser_storage_and_try_again", "error.that_name_is_already_in_use", "error.the_backup_contains_an_invalid_shortcut", "error.the_backup_contains_an_invalid_website_address", "error.the_website_did_not_respond_check_your_settings_before_retrying", "error.theme_operation_cancelled", "error.theme_restore_failed_and_settings_rollback_could_not_be_completed", "error.theme_restore_failed_previous_configuration_restored", "error.this_backup_includes_recall_open_ntpure_with_a_compatible_extension_in_a_normal_tab_to_restore_it", "error.this_is_not_a_valid_ntpure_backup", "error.this_is_not_a_valid_ntpure_or_ntp_am_backup", "error.this_page_is_no_longer_saved", "error.this_page_is_no_longer_saved_185f0a18", "error.unable_to_save_theme", "error.unsupported_or_unreadable_image_header", "error.wallpaper_cannot_be_mirrored_safely_normal_settings_are_unchanged", "error.wallpaper_changed_in_another_tab_cancel_and_reopen_adjustment", "error.wallpaper_unavailable", "error.website_access_was_not_granted", "error.website_backup_failed", "error.your_browser_could_not_read_bookmarks", "error.your_browser_does_not_support_private_preference_synchronisation", "ui.backup_failed", "ui.could_not_read_that_backup_file", "ui.could_not_remove_page", "ui.could_not_remove_pages", "ui.unable_to_read_this_photo"];
  // One active dictionary; transport and preference wiring are supplied
  // by the web/extension entry points in the integration step.
  const locales = Object.freeze(["en","de","fr","es","pt-BR","ru","ro","pl","tr"]);
  let active = english, activeLocale = "en", request = 0;
  function resolveLocale(selection = "auto", preferred = []) {
    if (selection !== "auto") return locales.includes(selection) ? selection : "en";
    if (!Array.isArray(preferred)) return "en";
    for (const value of preferred) {
      if (typeof value !== "string" || !/^[a-z]{2,3}(?:-[a-z0-9]{1,8})*$/i.test(value)) continue;
      const base = value.toLowerCase().split("-")[0];
      if (base === "pt") return "pt-BR";
      if (locales.includes(base)) return base;
    }
    return "en";
  }
  const placeholders = value => (value.match(/\{[A-Za-z][A-Za-z0-9_]*\}/g)||[]).sort().join("|");
  function validateDictionary(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) return null;
    const result = Object.create(null);
    for (const key of Object.keys(english)) {
      if (own(data,key) && typeof data[key] === "string" && data[key].trim() &&
          placeholders(data[key]) === placeholders(english[key])) result[key] = data[key];
    }
    return Object.keys(result).length ? Object.freeze(result) : null;
  }
  async function setLanguage(selection, preferred, load, root) {
    const ticket = ++request, wanted = resolveLocale(selection, preferred);
    let next = english, locale = "en";
    if (wanted !== "en") {
      if (wanted === activeLocale) { next=active;locale=activeLocale; }
      else {
        try {
          const loaded = validateDictionary(await load(wanted));
          if (loaded) { next=loaded;locale=wanted; }
        } catch {} // Missing or unavailable dictionary: safe English fallback.
      }
    }
    if (ticket !== request) return {locale:activeLocale,stale:true};
    const previous = active;
    active = next; activeLocale = locale;
    if (root) {
      refreshBindings(root);
      renderStatic(root, active, previous);
      if (previous !== english) renderStatic(root, active, english);
      if (root.documentElement) root.documentElement.lang=locale;
    }
    return {locale,stale:false};
  }
  // Bind generated UI text to its translation recipe, not a translated
  // string. Weak keys avoid retaining removed menus/cards/dialogues.
  const bindings = new WeakMap();
  const value = input => typeof input === "function" ? input() : input;
  function bind(node, property, recipe) {
    if (!node) return;
    const attr=property.startsWith("@"), name=attr?property.slice(1):property;
    const read=()=>attr?node.getAttribute(name):node[name];
    const write=v=>{if(attr)node.setAttribute(name,v);else node[name]=v;};
    write(value(recipe)??"");
    if(typeof recipe!=="function") {
      bindings.get(node)?.delete(property);
      return read();
    }
    let records=bindings.get(node);
    if(!records){records=new Map();bindings.set(node,records);node.setAttribute?.("data-ntp-i18n-bound","");}
    records.set(property,{recipe,last:read()});
    return read();
  }
  function refreshBindings(root) {
    for (const node of root.querySelectorAll("[data-ntp-i18n-bound]")) {
      const records=bindings.get(node);if(!records)continue;
      for (const [property,record] of records) {
        const attr=property.startsWith("@"),name=attr?property.slice(1):property;
        const current=attr?node.getAttribute(name):node[name];
        // Independent writes (including user content) take ownership.
        if(current!==record.last){records.delete(property);continue;}
        try {
          const next=value(record.recipe)??"";
          if(current!==next){if(attr)node.setAttribute(name,next);else node[name]=next;}
          record.last=attr?node.getAttribute(name):node[name];
        }catch{records.delete(property);}
      }
    }
  }
  const groupName=group=>group?.id==="general"?t("ui.general"):group?.name||"";
  const errorLookup = new Map(errorKeys.map(key => [english[key], key]));
  function message(value, dictionary = active) {
    const key = errorLookup.get(value);
    return key ? t(key, {}, dictionary) : value;
  }
  function t(key, values = {}, dictionary = active) {
    const message = own(dictionary, key) && typeof dictionary[key] === "string"
      ? dictionary[key] : own(english, key) ? english[key] : key;
    return message.replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, (match, name) =>
      own(values, name) ? String(values[name]) : match);
  }
  // A document/template may carry dynamic labels already populated by its own
  // scripts. Only replace marked direct text nodes/attributes still equal to
  // the prior catalogue value; never overwrite user-provided or generated data.
  function renderStatic(root, dictionary = active, previous = english) {
    const selector = "[data-ntp-i18n-text],[data-ntp-i18n-aria-label],[data-ntp-i18n-title],[data-ntp-i18n-placeholder],[data-ntp-i18n-alt]";
    for (const element of root.querySelectorAll(selector)) {
      const markers = element.getAttribute("data-ntp-i18n-text");
      if (markers) {
        const nodes = [...element.childNodes].filter(n => n.nodeType === 3 && n.nodeValue.trim());
        markers.split("|").forEach((key, i) => {
          const node = nodes[i];
          if (!node || !key || node.nodeValue.trim() !== t(key, {}, previous)) return;
          node.nodeValue = node.nodeValue.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, before, after) =>
            before + t(key, {}, dictionary) + after);
        });
      }
      for (const attr of ["aria-label", "title", "placeholder", "alt"]) {
        const key = element.getAttribute("data-ntp-i18n-" + attr);
        if (key && element.getAttribute(attr) === t(key, {}, previous)) element.setAttribute(attr, t(key, {}, dictionary));
      }
    }
  }
  globalThis.NTPureI18n = Object.freeze({ t, message, renderStatic, bind, refreshBindings, value, groupName, english, locales, resolveLocale, setLanguage, get locale(){return activeLocale;} });
})();
