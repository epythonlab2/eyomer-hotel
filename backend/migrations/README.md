# Database migrations

Run from the repository root:

```bash
alembic -c backend/alembic.ini upgrade head
alembic -c backend/alembic.ini current
alembic -c backend/alembic.ini downgrade -1
```

Set `DATABASE_URL` before migrating a non-default database. Never downgrade production without a verified backup and reviewed rollback plan.
