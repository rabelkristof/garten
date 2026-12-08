CREATE FUNCTION add_owner() RETURNS trigger AS $$
    BEGIN
        INSERT INTO "ProjectMembership" (project_id, user_id) VALUES (NEW.id, NEW.owner_id);
        RETURN NULL;
    END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER add_owner_to_membership
AFTER INSERT ON "Project"
FOR EACH ROW EXECUTE FUNCTION add_owner();