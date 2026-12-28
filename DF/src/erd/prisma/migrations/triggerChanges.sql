SELECT tam.create_version_triggers(
    'ct001_tgw2',
    ARRAY[
    'mytable',    'hierarchy_table'        ]::text[]
    );
