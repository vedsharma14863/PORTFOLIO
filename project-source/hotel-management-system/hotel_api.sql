CREATE OR REPLACE PACKAGE hotel_api AS
  PROCEDURE book_room(
    p_guest_id IN guest.guest_id%TYPE,
    p_room_id IN room.room_id%TYPE,
    p_check_in IN DATE,
    p_check_out IN DATE,
    p_created_by IN employee.employee_id%TYPE,
    p_reservation_id OUT hotel_reservation.reservation_id%TYPE
  );

  PROCEDURE cancel_reservation(
    p_reservation_id IN hotel_reservation.reservation_id%TYPE,
    p_cancelled_by IN employee.employee_id%TYPE,
    p_reason IN VARCHAR2 DEFAULT NULL
  );
END hotel_api;
/

CREATE OR REPLACE PACKAGE BODY hotel_api AS
  PROCEDURE book_room(
    p_guest_id IN guest.guest_id%TYPE,
    p_room_id IN room.room_id%TYPE,
    p_check_in IN DATE,
    p_check_out IN DATE,
    p_created_by IN employee.employee_id%TYPE,
    p_reservation_id OUT hotel_reservation.reservation_id%TYPE
  ) IS
    v_room_active room.active%TYPE;
    v_conflicts PLS_INTEGER;
  BEGIN
    IF p_check_in IS NULL OR p_check_out IS NULL OR p_check_out <= p_check_in THEN
      RAISE_APPLICATION_ERROR(-20001, 'Check-out must be later than check-in');
    END IF;

    SELECT active INTO v_room_active
      FROM room
     WHERE room_id = p_room_id
       FOR UPDATE;
    IF v_room_active <> 'Y' THEN
      RAISE_APPLICATION_ERROR(-20002, 'Room is not active');
    END IF;

    SELECT COUNT(*) INTO v_conflicts
      FROM hotel_reservation
     WHERE room_id = p_room_id
       AND status IN ('CONFIRMED', 'CHECKED_IN')
       AND check_in < p_check_out
       AND check_out > p_check_in;
    IF v_conflicts > 0 THEN
      RAISE_APPLICATION_ERROR(-20003, 'Room is not available for those dates');
    END IF;

    INSERT INTO hotel_reservation (guest_id, room_id, created_by, check_in, check_out)
    VALUES (p_guest_id, p_room_id, p_created_by, p_check_in, p_check_out)
    RETURNING reservation_id INTO p_reservation_id;
  END book_room;

  PROCEDURE cancel_reservation(
    p_reservation_id IN hotel_reservation.reservation_id%TYPE,
    p_cancelled_by IN employee.employee_id%TYPE,
    p_reason IN VARCHAR2 DEFAULT NULL
  ) IS
  BEGIN
    UPDATE hotel_reservation
       SET status = 'CANCELLED'
     WHERE reservation_id = p_reservation_id
       AND status = 'CONFIRMED';

    IF SQL%ROWCOUNT = 0 THEN
      RAISE_APPLICATION_ERROR(-20004, 'Confirmed reservation not found');
    END IF;

    INSERT INTO reservation_cancellation (reservation_id, cancelled_by, reason)
    VALUES (p_reservation_id, p_cancelled_by, p_reason);
  END cancel_reservation;
END hotel_api;
/
