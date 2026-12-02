SELECT tam.create_version_triggers(
    'ct006_leap',
    ARRAY[
    'leap_case_template',    'leap_case_template_dtl',    'activity_check_list',    'activity_check_list_item',    'leap_batch',    'leap_batch_dtl',    'leap_customer',    'leap_customer_case',    'leap_case_action',    'leap_case_log',    'leap_case_rule_log',    'leap_customer_accounts'        ]::text[]
    );
