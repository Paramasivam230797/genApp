SELECT tam.create_version_triggers(
    'ct003_bg',
    ARRAY[
    'bg_customer',    'bg_application',    'bg_document',    'bg_notification',    'bg_audit_log',    'bg_error_log',    'bg_branch',    'bg_status_master',    'bg_system_setup',    'bg_lookup_master',    'bg_sequence_control',    'bg_application_dtl'        ]::text[]
    );
