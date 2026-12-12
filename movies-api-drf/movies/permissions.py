from rest_framework import permissions


class IsSuperuserOrReadOnly(permissions.BasePermission):
    """Lettura per tutti; creazione, modifica ed eliminazione solo per i superuser."""

    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        user = request.user
        return bool(user and user.is_authenticated and user.is_superuser)
