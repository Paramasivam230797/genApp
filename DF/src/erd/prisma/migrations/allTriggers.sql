

CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_source_main ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_source_main_version
ON ct005_vgph."vgph_source_main";
-- end --
CREATE TRIGGER trg_vgph_source_main_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_source_main"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_source_main ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_source_tran_main ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_source_tran_main_version
ON ct005_vgph."vgph_source_tran_main";
-- end --
CREATE TRIGGER trg_vgph_source_tran_main_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_source_tran_main"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_source_tran_main ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_tran_dtl_main ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_tran_dtl_main_version
ON ct005_vgph."vgph_tran_dtl_main";
-- end --
CREATE TRIGGER trg_vgph_tran_dtl_main_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_tran_dtl_main"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_tran_dtl_main ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_tran_log_main ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_tran_log_main_version
ON ct005_vgph."vgph_tran_log_main";
-- end --
CREATE TRIGGER trg_vgph_tran_log_main_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_tran_log_main"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_tran_log_main ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_tran_error_log_main ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_tran_error_log_main_version
ON ct005_vgph."vgph_tran_error_log_main";
-- end --
CREATE TRIGGER trg_vgph_tran_error_log_main_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_tran_error_log_main"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_tran_error_log_main ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_destination_main ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_destination_main_version
ON ct005_vgph."vgph_destination_main";
-- end --
CREATE TRIGGER trg_vgph_destination_main_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_destination_main"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_destination_main ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_destination_tran_main ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_destination_tran_main_version
ON ct005_vgph."vgph_destination_tran_main";
-- end --
CREATE TRIGGER trg_vgph_destination_tran_main_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_destination_tran_main"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_destination_tran_main ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_nf_tran_main ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_nf_tran_main_version
ON ct005_vgph."vgph_nf_tran_main";
-- end --
CREATE TRIGGER trg_vgph_nf_tran_main_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_nf_tran_main"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_nf_tran_main ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_process_exception_main ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_process_exception_main_version
ON ct005_vgph."vgph_process_exception_main";
-- end --
CREATE TRIGGER trg_vgph_process_exception_main_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_process_exception_main"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_process_exception_main ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_temp_main ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_temp_main_version
ON ct005_vgph."vgph_temp_main";
-- end --
CREATE TRIGGER trg_vgph_temp_main_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_temp_main"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_temp_main ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_trn_secure_token ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_trn_secure_token_version
ON ct005_vgph."vgph_trn_secure_token";
-- end --
CREATE TRIGGER trg_vgph_trn_secure_token_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_trn_secure_token"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_trn_secure_token ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_charge_tran ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_charge_tran_version
ON ct005_vgph."vgph_charge_tran";
-- end --
CREATE TRIGGER trg_vgph_charge_tran_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_charge_tran"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_charge_tran ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_source_corporate ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_source_corporate_version
ON ct005_vgph."vgph_source_corporate";
-- end --
CREATE TRIGGER trg_vgph_source_corporate_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_source_corporate"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_source_corporate ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_corporate ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_corporate_version
ON ct005_vgph."vgph_corporate";
-- end --
CREATE TRIGGER trg_vgph_corporate_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_corporate"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_corporate ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_source_employee ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_source_employee_version
ON ct005_vgph."vgph_source_employee";
-- end --
CREATE TRIGGER trg_vgph_source_employee_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_source_employee"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_source_employee ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_employee ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_employee_version
ON ct005_vgph."vgph_employee";
-- end --
CREATE TRIGGER trg_vgph_employee_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_employee"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_employee ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_source_si ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_source_si_version
ON ct005_vgph."vgph_source_si";
-- end --
CREATE TRIGGER trg_vgph_source_si_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_source_si"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_source_si ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_si ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_si_version
ON ct005_vgph."vgph_si";
-- end --
CREATE TRIGGER trg_vgph_si_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_si"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_si ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_corporate_relationship ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_corporate_relationship_version
ON ct005_vgph."vgph_corporate_relationship";
-- end --
CREATE TRIGGER trg_vgph_corporate_relationship_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_corporate_relationship"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_corporate_relationship ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_corporate_relationship_exception ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_corporate_relationship_exception_version
ON ct005_vgph."vgph_corporate_relationship_exception";
-- end --
CREATE TRIGGER trg_vgph_corporate_relationship_exception_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_corporate_relationship_exception"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_corporate_relationship_exception ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_cob_error_log ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_cob_error_log_version
ON ct005_vgph."vgph_cob_error_log";
-- end --
CREATE TRIGGER trg_vgph_cob_error_log_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_cob_error_log"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_cob_error_log ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_participant_bank ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_participant_bank_version
ON ct005_vgph."vgph_participant_bank";
-- end --
CREATE TRIGGER trg_vgph_participant_bank_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_participant_bank"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_participant_bank ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_participant_branch ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_participant_branch_version
ON ct005_vgph."vgph_participant_branch";
-- end --
CREATE TRIGGER trg_vgph_participant_branch_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_participant_branch"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_participant_branch ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_correspondent_bank ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_correspondent_bank_version
ON ct005_vgph."vgph_correspondent_bank";
-- end --
CREATE TRIGGER trg_vgph_correspondent_bank_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_correspondent_bank"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_correspondent_bank ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_correspondent_exception ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_correspondent_exception_version
ON ct005_vgph."vgph_correspondent_exception";
-- end --
CREATE TRIGGER trg_vgph_correspondent_exception_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_correspondent_exception"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_correspondent_exception ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_correspondent_nostro ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_correspondent_nostro_version
ON ct005_vgph."vgph_correspondent_nostro";
-- end --
CREATE TRIGGER trg_vgph_correspondent_nostro_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_correspondent_nostro"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_correspondent_nostro ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_holiday ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_holiday_version
ON ct005_vgph."vgph_holiday";
-- end --
CREATE TRIGGER trg_vgph_holiday_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_holiday"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_holiday ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_clearing_holiday ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_clearing_holiday_version
ON ct005_vgph."vgph_clearing_holiday";
-- end --
CREATE TRIGGER trg_vgph_clearing_holiday_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_clearing_holiday"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_clearing_holiday ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_clearing_session ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_clearing_session_version
ON ct005_vgph."vgph_clearing_session";
-- end --
CREATE TRIGGER trg_vgph_clearing_session_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_clearing_session"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_clearing_session ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_participant_bank_status ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_participant_bank_status_version
ON ct005_vgph."vgph_participant_bank_status";
-- end --
CREATE TRIGGER trg_vgph_participant_bank_status_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_participant_bank_status"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_participant_bank_status ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_charge_setup ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_charge_setup_version
ON ct005_vgph."vgph_charge_setup";
-- end --
CREATE TRIGGER trg_vgph_charge_setup_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_charge_setup"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_charge_setup ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_charge_config ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_charge_config_version
ON ct005_vgph."vgph_charge_config";
-- end --
CREATE TRIGGER trg_vgph_charge_config_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_charge_config"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_charge_config ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_charge_invoice ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_charge_invoice_version
ON ct005_vgph."vgph_charge_invoice";
-- end --
CREATE TRIGGER trg_vgph_charge_invoice_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_charge_invoice"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_charge_invoice ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_beneficiary ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_beneficiary_version
ON ct005_vgph."vgph_beneficiary";
-- end --
CREATE TRIGGER trg_vgph_beneficiary_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_beneficiary"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_beneficiary ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_account_beneficiary ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_account_beneficiary_version
ON ct005_vgph."vgph_account_beneficiary";
-- end --
CREATE TRIGGER trg_vgph_account_beneficiary_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_account_beneficiary"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_account_beneficiary ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_source_staging ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_source_staging_version
ON ct005_vgph."vgph_source_staging";
-- end --
CREATE TRIGGER trg_vgph_source_staging_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_source_staging"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_source_staging ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_source_tran_staging ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_source_tran_staging_version
ON ct005_vgph."vgph_source_tran_staging";
-- end --
CREATE TRIGGER trg_vgph_source_tran_staging_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_source_tran_staging"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_source_tran_staging ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_tran_dtl_staging ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_tran_dtl_staging_version
ON ct005_vgph."vgph_tran_dtl_staging";
-- end --
CREATE TRIGGER trg_vgph_tran_dtl_staging_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_tran_dtl_staging"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_tran_dtl_staging ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_destination_staging ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_destination_staging_version
ON ct005_vgph."vgph_destination_staging";
-- end --
CREATE TRIGGER trg_vgph_destination_staging_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_destination_staging"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_destination_staging ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_destination_tran_staging ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_destination_tran_staging_version
ON ct005_vgph."vgph_destination_tran_staging";
-- end --
CREATE TRIGGER trg_vgph_destination_tran_staging_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_destination_tran_staging"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_destination_tran_staging ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_vgph_temp_staging ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_vgph_temp_staging_version
ON ct005_vgph."vgph_temp_staging";
-- end --
CREATE TRIGGER trg_vgph_temp_staging_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."vgph_temp_staging"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_vgph_temp_staging ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_wps_mohre_api_calls ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_wps_mohre_api_calls_version
ON ct005_vgph."wps_mohre_api_calls";
-- end --
CREATE TRIGGER trg_wps_mohre_api_calls_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."wps_mohre_api_calls"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_wps_mohre_api_calls ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_wps_mohre_employee_dtl ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_wps_mohre_employee_dtl_version
ON ct005_vgph."wps_mohre_employee_dtl";
-- end --
CREATE TRIGGER trg_wps_mohre_employee_dtl_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."wps_mohre_employee_dtl"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_wps_mohre_employee_dtl ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_wps_mohre_salary_dtl ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_wps_mohre_salary_dtl_version
ON ct005_vgph."wps_mohre_salary_dtl";
-- end --
CREATE TRIGGER trg_wps_mohre_salary_dtl_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."wps_mohre_salary_dtl"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_wps_mohre_salary_dtl ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_customer_proxy ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_customer_proxy_version
ON ct005_vgph."npss_customer_proxy";
-- end --
CREATE TRIGGER trg_npss_customer_proxy_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_customer_proxy"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_customer_proxy ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_customer_accounts ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_customer_accounts_version
ON ct005_vgph."npss_customer_accounts";
-- end --
CREATE TRIGGER trg_npss_customer_accounts_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_customer_accounts"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_customer_accounts ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_customer_appid ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_customer_appid_version
ON ct005_vgph."npss_customer_appid";
-- end --
CREATE TRIGGER trg_npss_customer_appid_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_customer_appid"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_customer_appid ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_merchant_proxy ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_merchant_proxy_version
ON ct005_vgph."npss_merchant_proxy";
-- end --
CREATE TRIGGER trg_npss_merchant_proxy_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_merchant_proxy"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_merchant_proxy ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_merchant_appid ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_merchant_appid_version
ON ct005_vgph."npss_merchant_appid";
-- end --
CREATE TRIGGER trg_npss_merchant_appid_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_merchant_appid"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_merchant_appid ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_merchant_accounts ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_merchant_accounts_version
ON ct005_vgph."npss_merchant_accounts";
-- end --
CREATE TRIGGER trg_npss_merchant_accounts_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_merchant_accounts"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_merchant_accounts ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_merchant_shops ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_merchant_shops_version
ON ct005_vgph."npss_merchant_shops";
-- end --
CREATE TRIGGER trg_npss_merchant_shops_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_merchant_shops"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_merchant_shops ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_merchant_cashdesk ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_merchant_cashdesk_version
ON ct005_vgph."npss_merchant_cashdesk";
-- end --
CREATE TRIGGER trg_npss_merchant_cashdesk_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_merchant_cashdesk"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_merchant_cashdesk ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_sm_process_log ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_sm_process_log_version
ON ct005_vgph."npss_sm_process_log";
-- end --
CREATE TRIGGER trg_npss_sm_process_log_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_sm_process_log"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_sm_process_log ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_core_api_process_log ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_core_api_process_log_version
ON ct005_vgph."npss_core_api_process_log";
-- end --
CREATE TRIGGER trg_npss_core_api_process_log_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_core_api_process_log"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_core_api_process_log ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_camt_account_report ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_camt_account_report_version
ON ct005_vgph."npss_camt_account_report";
-- end --
CREATE TRIGGER trg_npss_camt_account_report_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_camt_account_report"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_camt_account_report ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_camt_acc_crdr_ntfn ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_camt_acc_crdr_ntfn_version
ON ct005_vgph."npss_camt_acc_crdr_ntfn";
-- end --
CREATE TRIGGER trg_npss_camt_acc_crdr_ntfn_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_camt_acc_crdr_ntfn"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_camt_acc_crdr_ntfn ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_camt_acc_stmt ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_camt_acc_stmt_version
ON ct005_vgph."npss_camt_acc_stmt";
-- end --
CREATE TRIGGER trg_npss_camt_acc_stmt_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_camt_acc_stmt"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_camt_acc_stmt ();
-- end --
CREATE OR REPLACE FUNCTION ct005_vgph.trg_fn_npss_fe_api_logs ()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    -- Columns that must NEVER cause a version bump on their own.
    -- Lock fields + version itself + audit/metadata fields.
    ignored_cols CONSTANT text[] := ARRAY[
        'trs_version',
        'trs_locked_by',
        'trs_locked_time',
        'trs_modified_date',
        'trs_modified_by'
        -- add other pure-metadata cols here if your app touches them
        -- on lock ops, e.g. 'trs_process_id', 'trs_token_id'
    ];
BEGIN
    IF TG_OP = 'INSERT' THEN
        NEW.trs_version := '1';
        RETURN NEW;
    END IF;
    IF TG_OP = 'UPDATE' THEN
        -- Compare the two rows with the ignored keys removed.
        IF (to_jsonb(OLD) - ignored_cols)
             IS DISTINCT FROM
           (to_jsonb(NEW) - ignored_cols)
        THEN
            -- A real business column changed -> bump.
            NEW.trs_version := (COALESCE(OLD.trs_version::int, 1) + 1)::text;
        ELSE
            -- Lock-only (or no) business change -> keep the version.
            -- Force it, so an app that accidentally sends a new
            -- trs_version in the SET clause can't bump it either.
            NEW.trs_version := OLD.trs_version;
        END IF;
        RETURN NEW;
    END IF;
  RETURN NEW;
END;
$$;
-- end --
DROP TRIGGER IF EXISTS trg_npss_fe_api_logs_version
ON ct005_vgph."npss_fe_api_logs";
-- end --
CREATE TRIGGER trg_npss_fe_api_logs_version
BEFORE INSERT OR UPDATE
ON ct005_vgph."npss_fe_api_logs"
FOR EACH ROW
EXECUTE FUNCTION ct005_vgph.trg_fn_npss_fe_api_logs ();
-- end --
