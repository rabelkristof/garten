CREATE FUNCTION add_owner() RETURNS trigger AS $$
    DECLARE
        owner_role_id BIGINT;
    BEGIN
        INSERT INTO "Role" (name, permissions, project_id) VALUES ('Owner', -1, NEW.id) RETURNING id INTO owner_role_id; -- -1 = all bits set = all permissions
        INSERT INTO "ProjectMembership" (project_id, user_id, role_id) VALUES (NEW.id, NEW.owner_id, owner_role_id);
        RETURN NULL;
    END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER add_owner_to_membership
AFTER INSERT ON "Project"
FOR EACH ROW EXECUTE FUNCTION add_owner();