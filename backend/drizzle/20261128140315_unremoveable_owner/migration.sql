CREATE FUNCTION protect_owner() RETURNS trigger AS $$
    DECLARE
        owner_id BIGINT := (SELECT owner_id FROM "Project" WHERE id = OLD.project_id);
    BEGIN
        IF OLD.user_id = owner_id THEN
            RAISE EXCEPTION 'Can''t delete the membership of someone who is the owner';
            RETURN NULL;
        END IF;
    END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER protect_owner_deletion
BEFORE DELETE ON "ProjectMembership"
FOR EACH ROW EXECUTE FUNCTION protect_owner();