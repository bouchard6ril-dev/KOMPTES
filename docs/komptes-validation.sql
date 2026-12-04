CREATE FUNCTION komptes_private.valid_entries(p jsonb) RETURNS boolean LANGUAGE plpgsql IMMUTABLE SET search_path='' AS $$
DECLARE x jsonb;
BEGIN
IF jsonb_typeof(p) IS DISTINCT FROM 'array' THEN RETURN false; END IF;
IF jsonb_array_length(p)>10000 THEN RETURN false; END IF;
FOR x IN SELECT value FROM jsonb_array_elements(p) LOOP
IF jsonb_typeof(x) IS DISTINCT FROM 'object' OR jsonb_typeof(x->'amount') IS DISTINCT FROM 'number' OR jsonb_typeof(x->'date') IS DISTINCT FROM 'string' THEN RETURN false; END IF;
IF (x->>'amount')::numeric NOT BETWEEN 0 AND 1000000000000 OR (x->>'date') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' THEN RETURN false; END IF;
PERFORM (x->>'date')::date;
END LOOP;
RETURN true;
EXCEPTION WHEN invalid_datetime_format OR datetime_field_overflow THEN RETURN false;
END $$;
CREATE FUNCTION komptes_private.valid_budget(p jsonb) RETURNS boolean LANGUAGE plpgsql IMMUTABLE SET search_path='' AS $$
DECLARE x jsonb; y jsonb;
BEGIN
IF jsonb_typeof(p) IS DISTINCT FROM 'object' OR p->'demo' IS DISTINCT FROM 'false'::jsonb OR jsonb_typeof(p->'items') IS DISTINCT FROM 'array' OR jsonb_typeof(p->'gains') IS DISTINCT FROM 'array' OR octet_length(p::text)>1048576 THEN RETURN false; END IF;
IF jsonb_array_length(p->'items')>10000 OR NOT komptes_private.valid_entries(p->'gains') THEN RETURN false; END IF;
IF (SELECT count(DISTINCT value->>'id') FROM jsonb_array_elements(p->'items'))<>jsonb_array_length(p->'items') THEN RETURN false; END IF;
FOR x IN SELECT value FROM jsonb_array_elements(p->'items') LOOP
IF jsonb_typeof(x) IS DISTINCT FROM 'object' OR jsonb_typeof(x->'id') IS DISTINCT FROM 'string' OR coalesce(length(x->>'id'),0) NOT BETWEEN 1 AND 10000 OR jsonb_typeof(x->'n') IS DISTINCT FROM 'string' OR jsonb_typeof(x->'e') IS DISTINCT FROM 'string' OR coalesce(x->>'t','') NOT IN ('income','fixed','envelope','annual','project') OR jsonb_typeof(x->'a') IS DISTINCT FROM 'number' OR jsonb_typeof(x->'saved') IS DISTINCT FROM 'number' OR jsonb_typeof(x->'months') IS DISTINCT FROM 'number' OR jsonb_typeof(x->'opt') IS DISTINCT FROM 'boolean' OR jsonb_typeof(x->'studies') IS DISTINCT FROM 'array' THEN RETURN false; END IF;
IF (x->>'a')::numeric NOT BETWEEN 0 AND 1000000000000 OR (x->>'saved')::numeric NOT BETWEEN 0 AND 1000000000000 OR (x->>'months')::numeric NOT BETWEEN 1 AND 120 OR trunc((x->>'months')::numeric)<>(x->>'months')::numeric OR NOT komptes_private.valid_entries(x->'history') OR NOT komptes_private.valid_entries(x->'ledger') THEN RETURN false; END IF;
FOR y IN SELECT value FROM jsonb_array_elements(x->'studies') LOOP
IF jsonb_typeof(y->'name') IS DISTINCT FROM 'string' OR jsonb_typeof(y->'source') IS DISTINCT FROM 'string' OR jsonb_typeof(y->'notes') IS DISTINCT FROM 'string' OR jsonb_typeof(y->'equiv') IS DISTINCT FROM 'boolean' OR NOT komptes_private.valid_entries(jsonb_build_array(jsonb_build_object('amount',y->'price','date',y->'date'))) THEN RETURN false; END IF;
END LOOP;
END LOOP;
RETURN true;
END $$;
REVOKE ALL ON FUNCTION komptes_private.valid_entries(jsonb),komptes_private.valid_budget(jsonb) FROM PUBLIC,anon,authenticated;
ALTER TABLE komptes_private.budgets ADD CONSTRAINT komptes_payload_structure CHECK (komptes_private.valid_budget(payload));